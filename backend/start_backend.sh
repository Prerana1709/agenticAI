#!/bin/bash
echo "Starting TalentFlow Backend Server..."
echo ""
echo "Make sure you have:"
echo "1. Python virtual environment activated"
echo "2. Dependencies installed (pip install -r requirements.txt)"
echo "3. .env file configured"
echo ""
cd "$(dirname "$0")"
python run.py




