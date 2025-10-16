# AI Trip Smart - Deployment Guide

This guide provides comprehensive instructions for deploying the AI Trip Smart application using Docker and Docker Compose.

## Prerequisites

Before deploying the application, ensure you have the following installed:

- **Docker** (version 20.10 or higher)
- **Docker Compose** (version 2.0 or higher)
- **Git** (for cloning the repository)

### Installing Docker

#### Windows
1. Download Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/)
2. Install and start Docker Desktop
3. Verify installation: `docker --version`

#### macOS
1. Download Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/)
2. Install and start Docker Desktop
3. Verify installation: `docker --version`

#### Linux (Ubuntu/Debian)
```bash
# Update package index
sudo apt-get update

# Install Docker
sudo apt-get install docker.io docker-compose

# Start Docker service
sudo systemctl start docker
sudo systemctl enable docker

# Add user to docker group (optional)
sudo usermod -aG docker $USER
```

## Quick Start

### Option 1: Using Deployment Scripts (Recommended)

#### Windows (PowerShell)
```powershell
# Deploy using Docker run
.\deploy.ps1 deploy

# Deploy using Docker Compose
.\deploy.ps1 deploy compose

# Check status
.\deploy.ps1 status

# View logs
.\deploy.ps1 logs

# Stop application
.\deploy.ps1 stop
```

#### Linux/macOS (Bash)
```bash
# Make script executable
chmod +x deploy.sh

# Deploy using Docker run
./deploy.sh deploy

# Deploy using Docker Compose
./deploy.sh deploy compose

# Check status
./deploy.sh status

# View logs
./deploy.sh logs

# Stop application
./deploy.sh stop
```

### Option 2: Manual Docker Commands

#### Using Docker Run
```bash
# Build the image
docker build -t ai-trip-smart .

# Run the container
docker run -d --name ai-trip-smart-app -p 3000:3000 --restart unless-stopped ai-trip-smart

# Check status
docker ps

# View logs
docker logs -f ai-trip-smart-app

# Stop the container
docker stop ai-trip-smart-app
docker rm ai-trip-smart-app
```

#### Using Docker Compose
```bash
# Start the application
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop the application
docker-compose down
```

## Production Deployment

### Using Docker Compose with Reverse Proxy

For production deployment with SSL and reverse proxy:

1. **Enable the production profile:**
```bash
docker-compose --profile production up -d
```

2. **Configure SSL certificates:**
   - Place your SSL certificates in the `ssl/` directory
   - Update `nginx-proxy.conf` with your domain name
   - Uncomment the HTTPS server block in `nginx-proxy.conf`

3. **Set up environment variables:**
```bash
# Create .env file
echo "NODE_ENV=production" > .env
```

### Cloud Deployment

#### AWS EC2
1. Launch an EC2 instance (t2.micro or larger)
2. Install Docker and Docker Compose
3. Clone your repository
4. Run the deployment script
5. Configure security groups to allow traffic on port 80/443

#### Google Cloud Platform
1. Create a Compute Engine instance
2. Install Docker and Docker Compose
3. Clone your repository
4. Run the deployment script
5. Configure firewall rules

#### DigitalOcean
1. Create a Droplet
2. Install Docker and Docker Compose
3. Clone your repository
4. Run the deployment script
5. Configure firewall

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=production
PORT=3000
```

### Nginx Configuration

The application includes optimized Nginx configurations:

- **`nginx.conf`**: Main application server configuration
- **`nginx-proxy.conf`**: Reverse proxy configuration for production

### Build Optimization

The Vite configuration is optimized for production:

- Code splitting for better performance
- Asset optimization
- Source maps disabled in production
- Minification enabled

## Monitoring and Maintenance

### Health Checks

The application includes health check endpoints:

- **Application health**: `http://localhost:3000/health`
- **Docker health check**: Built into the container

### Logs

View application logs:

```bash
# Using deployment script
./deploy.sh logs

# Using Docker directly
docker logs -f ai-trip-smart-app

# Using Docker Compose
docker-compose logs -f
```

### Updates

To update the application:

1. Pull the latest changes
2. Rebuild the image
3. Restart the container

```bash
# Using deployment script
./deploy.sh cleanup
./deploy.sh deploy

# Using Docker Compose
docker-compose down
docker-compose up -d --build
```

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Check what's using port 3000
netstat -tulpn | grep :3000

# Kill the process or use a different port
docker run -p 3001:3000 ai-trip-smart
```

#### Container Won't Start
```bash
# Check container logs
docker logs ai-trip-smart-app

# Check Docker daemon
docker info
```

#### Build Failures
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker build --no-cache -t ai-trip-smart .
```

### Performance Optimization

#### Resource Limits
Add resource limits to your Docker Compose file:

```yaml
services:
  ai-trip-smart:
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: '0.5'
```

#### Caching
The Nginx configuration includes aggressive caching for static assets.

## Security Considerations

### Production Security

1. **Use HTTPS**: Configure SSL certificates
2. **Firewall**: Restrict access to necessary ports only
3. **Updates**: Keep Docker and the application updated
4. **Secrets**: Use Docker secrets for sensitive data
5. **Non-root user**: The container runs as a non-root user

### Environment Variables

Never commit sensitive data to version control. Use environment variables or Docker secrets.

## Support

For deployment issues:

1. Check the logs: `./deploy.sh logs`
2. Verify Docker is running: `docker info`
3. Check container status: `./deploy.sh status`
4. Review this documentation

## File Structure

```
.
├── Dockerfile                 # Multi-stage Docker build
├── docker-compose.yml        # Docker Compose configuration
├── nginx.conf                # Nginx configuration for the app
├── nginx-proxy.conf          # Reverse proxy configuration
├── deploy.sh                 # Linux/macOS deployment script
├── deploy.ps1                # Windows deployment script
├── .dockerignore             # Docker ignore file
└── README-DEPLOYMENT.md      # This file
```

## Next Steps

After successful deployment:

1. Configure your domain name
2. Set up SSL certificates
3. Configure monitoring and logging
4. Set up automated backups
5. Implement CI/CD pipeline
