#!/bin/bash

# AI Trip Smart - Deployment Script
# This script handles the deployment of the AI Trip Smart application

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="ai-trip-smart"
CONTAINER_NAME="ai-trip-smart-app"
IMAGE_NAME="ai-trip-smart"
PORT=3000

# Functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed and running
check_docker() {
    log_info "Checking Docker installation..."
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed. Please install Docker first."
        exit 1
    fi

    if ! docker info &> /dev/null; then
        log_error "Docker is not running. Please start Docker first."
        exit 1
    fi

    log_success "Docker is installed and running"
}

# Check if Docker Compose is available
check_docker_compose() {
    log_info "Checking Docker Compose..."
    if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
        log_error "Docker Compose is not available. Please install Docker Compose first."
        exit 1
    fi
    log_success "Docker Compose is available"
}

# Build the application
build_app() {
    log_info "Building the application..."
    
    # Clean previous builds
    log_info "Cleaning previous builds..."
    docker system prune -f
    
    # Build the Docker image
    log_info "Building Docker image: $IMAGE_NAME"
    docker build -t $IMAGE_NAME .
    
    log_success "Application built successfully"
}

# Deploy using Docker Compose
deploy_compose() {
    log_info "Deploying with Docker Compose..."
    
    # Stop existing containers
    log_info "Stopping existing containers..."
    docker-compose down 2>/dev/null || true
    
    # Start the application
    log_info "Starting the application..."
    docker-compose up -d
    
    log_success "Application deployed successfully with Docker Compose"
}

# Deploy using Docker run
deploy_docker() {
    log_info "Deploying with Docker run..."
    
    # Stop existing container
    log_info "Stopping existing container..."
    docker stop $CONTAINER_NAME 2>/dev/null || true
    docker rm $CONTAINER_NAME 2>/dev/null || true
    
    # Run the container
    log_info "Starting the application..."
    docker run -d \
        --name $CONTAINER_NAME \
        -p $PORT:3000 \
        --restart unless-stopped \
        $IMAGE_NAME
    
    log_success "Application deployed successfully with Docker run"
}

# Show application status
show_status() {
    log_info "Application Status:"
    echo "=================="
    
    # Check if container is running
    if docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | grep -q $CONTAINER_NAME; then
        log_success "Container is running"
        docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | grep $CONTAINER_NAME
    else
        log_warning "Container is not running"
    fi
    
    # Check application health
    log_info "Checking application health..."
    if curl -f http://localhost:$PORT/health &> /dev/null; then
        log_success "Application is healthy and accessible at http://localhost:$PORT"
    else
        log_warning "Application health check failed"
    fi
}

# Show logs
show_logs() {
    log_info "Showing application logs..."
    docker logs -f $CONTAINER_NAME
}

# Stop the application
stop_app() {
    log_info "Stopping the application..."
    
    # Stop Docker Compose if running
    docker-compose down 2>/dev/null || true
    
    # Stop Docker container if running
    docker stop $CONTAINER_NAME 2>/dev/null || true
    docker rm $CONTAINER_NAME 2>/dev/null || true
    
    log_success "Application stopped"
}

# Clean up
cleanup() {
    log_info "Cleaning up..."
    
    # Stop and remove containers
    stop_app
    
    # Remove images
    docker rmi $IMAGE_NAME 2>/dev/null || true
    
    # Clean up unused resources
    docker system prune -f
    
    log_success "Cleanup completed"
}

# Main deployment function
deploy() {
    log_info "Starting deployment of $APP_NAME..."
    
    check_docker
    check_docker_compose
    build_app
    
    # Choose deployment method
    if [ "$1" = "compose" ]; then
        deploy_compose
    else
        deploy_docker
    fi
    
    # Wait a moment for the application to start
    sleep 5
    
    show_status
    
    log_success "Deployment completed! Access your application at http://localhost:$PORT"
}

# Help function
show_help() {
    echo "AI Trip Smart - Deployment Script"
    echo "================================="
    echo ""
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  deploy [compose]  Deploy the application (default: docker run, use 'compose' for docker-compose)"
    echo "  status           Show application status"
    echo "  logs             Show application logs"
    echo "  stop             Stop the application"
    echo "  cleanup          Stop application and clean up resources"
    echo "  help             Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 deploy        Deploy using Docker run"
    echo "  $0 deploy compose Deploy using Docker Compose"
    echo "  $0 status        Check application status"
    echo "  $0 logs          View application logs"
}

# Main script logic
case "${1:-deploy}" in
    "deploy")
        deploy "$2"
        ;;
    "status")
        show_status
        ;;
    "logs")
        show_logs
        ;;
    "stop")
        stop_app
        ;;
    "cleanup")
        cleanup
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    *)
        log_error "Unknown command: $1"
        show_help
        exit 1
        ;;
esac
