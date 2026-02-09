#!/bin/bash

echo "🚀 PolicyHub Setup Script"
echo "========================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if MongoDB is running
echo -e "${BLUE}Checking MongoDB...${NC}"
if ! pgrep -x "mongod" > /dev/null; then
    echo -e "${YELLOW}⚠️  MongoDB is not running. Please start MongoDB first.${NC}"
    echo "   Docker: docker run -d -p 27017:27017 --name mongodb mongo:latest"
    echo "   Local: mongod"
    echo ""
fi

# Root setup
echo -e "${BLUE}Setting up Root...${NC}"
if [ ! -d "node_modules" ]; then
    echo "Installing root dependencies..."
    npm install
    echo -e "${GREEN}✅ Root dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Root dependencies already installed${NC}"
fi

# Backend setup
echo -e "${BLUE}Setting up Backend...${NC}"
cd backend
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo -e "${GREEN}✅ Created backend/.env${NC}"
else
    echo -e "${YELLOW}⚠️  backend/.env already exists${NC}"
fi

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
    echo -e "${GREEN}✅ Backend dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Backend dependencies already installed${NC}"
fi
cd ..

# Client setup
echo -e "${BLUE}Setting up Client...${NC}"
cd client
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo -e "${GREEN}✅ Created client/.env${NC}"
else
    echo -e "${YELLOW}⚠️  client/.env already exists${NC}"
fi

if [ ! -d "node_modules" ]; then
    echo "Installing client dependencies..."
    npm install
    echo -e "${GREEN}✅ Client dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Client dependencies already installed${NC}"
fi
cd ..

# Admin setup
echo -e "${BLUE}Setting up Admin...${NC}"
cd admin
if [ ! -d "node_modules" ]; then
    echo "Installing admin dependencies..."
    npm install
    echo -e "${GREEN}✅ Admin dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Admin dependencies already installed${NC}"
fi
cd ..

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "📝 Next steps:"
echo "1. Make sure MongoDB is running"
echo "2. Run 'npm run dev' in the root directory to start all services"
echo ""
echo "🌐 URLs:"
echo "   Backend: http://localhost:5001"
echo "   Client:  http://localhost:5173"
echo "   Admin:   http://localhost:5174"
echo ""
