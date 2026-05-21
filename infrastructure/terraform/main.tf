provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  default = "us-east-1"
}

# Create a Custom VPC
resource "aws_vpc" "forge_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  tags = {
    Name = "forge-saas-vpc"
  }
}

# Create Internet Gateway
resource "aws_internet_gateway" "forge_igw" {
  vpc_id = aws_vpc.forge_vpc.id
}

# Public Subnet
resource "aws_subnet" "forge_public_subnet" {
  vpc_id                  = aws_vpc.forge_vpc.id
  cidr_block              = "10.0.1.0/24"
  map_public_ip_on_launch = true
  tags = {
    Name = "forge-public-subnet"
  }
}

# Security Group for Ingress Router (Nginx/Web client ports)
resource "aws_security_group" "forge_web_sg" {
  name        = "forge-web-security-group"
  description = "Allows HTTP/HTTPS and SSH ingress"
  vpc_id      = aws_vpc.forge_vpc.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# EC2 Instance to Host the Docker Engine
resource "aws_instance" "forge_docker_host" {
  ami           = "ami-0fc5d935ebf8bc3bc" # Standard Ubuntu LTS
  instance_type = "t3.large"
  subnet_id     = aws_subnet.forge_public_subnet.id
  vpc_security_group_ids = [
    aws_security_group.forge_web_sg.id
  ]

  user_data = <<-EOF
              #!/bin/bash
              apt-get update
              apt-get install -y docker.io docker-compose git
              systemctl start docker
              systemctl enable docker
              EOF

  tags = {
    Name = "forge-production-server"
  }
}

output "instance_public_ip" {
  value       = aws_instance.forge_docker_host.public_ip
  description = "Public IP of the compiled Forge AI cluster server"
}
