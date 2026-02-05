"""
Script to run both Brevo and Notion MCP servers concurrently
"""
import subprocess
import sys
import os
from pathlib import Path

def run_servers():
    """Run both MCP servers in separate processes"""
    
    # Get the directory paths
    base_dir = Path(__file__).parent
    brevo_dir = base_dir / "brevo"
    notion_dir = base_dir / "notion"
    
    print("🚀 Starting MCP Servers...")
    print(f"   Brevo MCP: http://localhost:3001")
    print(f"   Notion MCP: http://localhost:3002")
    print("\nPress Ctrl+C to stop all servers\n")
    
    # Start both servers
    brevo_process = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--reload", "--port", "3001"],
        cwd=brevo_dir,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        universal_newlines=True
    )
    
    notion_process = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--reload", "--port", "3002"],
        cwd=notion_dir,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        universal_newlines=True
    )
    
    try:
        # Wait for both processes
        brevo_process.wait()
        notion_process.wait()
    except KeyboardInterrupt:
        print("\n\n🛑 Shutting down servers...")
        brevo_process.terminate()
        notion_process.terminate()
        brevo_process.wait()
        notion_process.wait()
        print("✅ Servers stopped")

if __name__ == "__main__":
    run_servers()
