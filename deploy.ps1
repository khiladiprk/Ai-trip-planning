# AI Trip Smart - Windows Deployment Script
# This script handles the deployment of the AI Trip Smart application on Windows

param(
    [Parameter(Position=0)]
    [string]$Command = "deploy",
    
    [Parameter(Position=1)]
    [string]$Method = "docker"
)

# Configuration
$APP_NAME = "ai-trip-smart"
$CONTAINER_NAME = "ai-trip-smart-app"
$IMAGE_NAME = "ai-trip-smart"
$PORT = 3000

# Functions
function Write-Info {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor Red
}

# Check if Docker is installed and running
function Test-Docker {
    Write-Info "Checking Docker installation..."
    
    try {
        $dockerVersion = docker --version 2>$null
        if (-not $dockerVersion) {
            throw "Docker not found"
        }
        
        $dockerInfo = docker info 2>$null
        if (-not $dockerInfo) {
            throw "Docker not running"
        }
        
        Write-Success "Docker is installed and running"
        return $true
    }
    catch {
        Write-Error "Docker is not installed or not running. Please install and start Docker Desktop first."
        return $false
    }
}

# Check if Docker Compose is available
function Test-DockerCompose {
    Write-Info "Checking Docker Compose..."
    
    try {
        $composeVersion = docker-compose --version 2>$null
        if (-not $composeVersion) {
            $composeVersion = docker compose version 2>$null
        }
        
        if (-not $composeVersion) {
            throw "Docker Compose not found"
        }
        
        Write-Success "Docker Compose is available"
        return $true
    }
    catch {
        Write-Error "Docker Compose is not available. Please install Docker Compose first."
        return $false
    }
}

# Build the application
function Build-App {
    Write-Info "Building the application..."
    
    # Clean previous builds
    Write-Info "Cleaning previous builds..."
    docker system prune -f
    
    # Build the Docker image
    Write-Info "Building Docker image: $IMAGE_NAME"
    docker build -t $IMAGE_NAME .
    
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Application built successfully"
        return $true
    } else {
        Write-Error "Failed to build application"
        return $false
    }
}

# Deploy using Docker Compose
function Deploy-Compose {
    Write-Info "Deploying with Docker Compose..."
    
    # Stop existing containers
    Write-Info "Stopping existing containers..."
    docker-compose down 2>$null
    
    # Start the application
    Write-Info "Starting the application..."
    docker-compose up -d
    
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Application deployed successfully with Docker Compose"
        return $true
    } else {
        Write-Error "Failed to deploy with Docker Compose"
        return $false
    }
}

# Deploy using Docker run
function Deploy-Docker {
    Write-Info "Deploying with Docker run..."
    
    # Stop existing container
    Write-Info "Stopping existing container..."
    docker stop $CONTAINER_NAME 2>$null
    docker rm $CONTAINER_NAME 2>$null
    
    # Run the container
    Write-Info "Starting the application..."
    docker run -d --name $CONTAINER_NAME -p "${PORT}:3000" --restart unless-stopped $IMAGE_NAME
    
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Application deployed successfully with Docker run"
        return $true
    } else {
        Write-Error "Failed to deploy with Docker run"
        return $false
    }
}

# Show application status
function Show-Status {
    Write-Info "Application Status:"
    Write-Host "=================="
    
    # Check if container is running
    $runningContainers = docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | Select-String $CONTAINER_NAME
    if ($runningContainers) {
        Write-Success "Container is running"
        Write-Host $runningContainers
    } else {
        Write-Warning "Container is not running"
    }
    
    # Check application health
    Write-Info "Checking application health..."
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:$PORT/health" -TimeoutSec 5 -UseBasicParsing
        if ($response.StatusCode -eq 200) {
            Write-Success "Application is healthy and accessible at http://localhost:$PORT"
        } else {
            Write-Warning "Application health check failed"
        }
    }
    catch {
        Write-Warning "Application health check failed: $($_.Exception.Message)"
    }
}

# Show logs
function Show-Logs {
    Write-Info "Showing application logs..."
    docker logs -f $CONTAINER_NAME
}

# Stop the application
function Stop-App {
    Write-Info "Stopping the application..."
    
    # Stop Docker Compose if running
    docker-compose down 2>$null
    
    # Stop Docker container if running
    docker stop $CONTAINER_NAME 2>$null
    docker rm $CONTAINER_NAME 2>$null
    
    Write-Success "Application stopped"
}

# Clean up
function Remove-App {
    Write-Info "Cleaning up..."
    
    # Stop and remove containers
    Stop-App
    
    # Remove images
    docker rmi $IMAGE_NAME 2>$null
    
    # Clean up unused resources
    docker system prune -f
    
    Write-Success "Cleanup completed"
}

# Main deployment function
function Deploy {
    param([string]$DeployMethod = "docker")
    
    Write-Info "Starting deployment of $APP_NAME..."
    
    if (-not (Test-Docker)) {
        exit 1
    }
    
    if (-not (Test-DockerCompose)) {
        exit 1
    }
    
    if (-not (Build-App)) {
        exit 1
    }
    
    # Choose deployment method
    if ($DeployMethod -eq "compose") {
        if (-not (Deploy-Compose)) {
            exit 1
        }
    } else {
        if (-not (Deploy-Docker)) {
            exit 1
        }
    }
    
    # Wait a moment for the application to start
    Start-Sleep -Seconds 5
    
    Show-Status
    
    Write-Success "Deployment completed! Access your application at http://localhost:$PORT"
}

# Help function
function Show-Help {
    Write-Host "AI Trip Smart - Windows Deployment Script"
    Write-Host "=========================================="
    Write-Host ""
    Write-Host "Usage: .\deploy.ps1 [COMMAND] [METHOD]"
    Write-Host ""
    Write-Host "Commands:"
    Write-Host "  deploy [docker|compose]  Deploy the application (default: docker)"
    Write-Host "  status                  Show application status"
    Write-Host "  logs                    Show application logs"
    Write-Host "  stop                    Stop the application"
    Write-Host "  cleanup                 Stop application and clean up resources"
    Write-Host "  help                    Show this help message"
    Write-Host ""
    Write-Host "Examples:"
    Write-Host "  .\deploy.ps1 deploy        Deploy using Docker run"
    Write-Host "  .\deploy.ps1 deploy compose Deploy using Docker Compose"
    Write-Host "  .\deploy.ps1 status        Check application status"
    Write-Host "  .\deploy.ps1 logs          View application logs"
}

# Main script logic
switch ($Command.ToLower()) {
    "deploy" {
        Deploy -DeployMethod $Method
    }
    "status" {
        Show-Status
    }
    "logs" {
        Show-Logs
    }
    "stop" {
        Stop-App
    }
    "cleanup" {
        Remove-App
    }
    "help" {
        Show-Help
    }
    default {
        Write-Error "Unknown command: $Command"
        Show-Help
        exit 1
    }
}
