// Animated Neural Network Visualization

class NeuralNetwork {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.connections = [];
        this.animationId = null;
        
        // Configuration
        this.nodeCount = 50;
        this.nodeSize = 2;
        this.connectionDistance = 150;
        this.nodeColor = 'rgba(34, 211, 238, 0.6)'; // Cyber cyan
        this.connectionColor = 'rgba(34, 211, 238, 0.2)'; // Faint cyan
        this.nodeVelocity = 0.5;
        
        // Setup
        this.resize();
        this.initializeNodes();
        this.animate();
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.resize();
            this.initializeNodes();
        });
    }
    
    resize() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }
    
    initializeNodes() {
        this.nodes = [];
        for (let i = 0; i < this.nodeCount; i++) {
            this.nodes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * this.nodeVelocity,
                vy: (Math.random() - 0.5) * this.nodeVelocity,
                radius: this.nodeSize
            });
        }
    }
    
    update() {
        // Update node positions
        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            
            // Bounce off edges
            if (node.x - node.radius < 0 || node.x + node.radius > this.canvas.width) {
                node.vx *= -1;
                node.x = Math.max(node.radius, Math.min(this.canvas.width - node.radius, node.x));
            }
            if (node.y - node.radius < 0 || node.y + node.radius > this.canvas.height) {
                node.vy *= -1;
                node.y = Math.max(node.radius, Math.min(this.canvas.height - node.radius, node.y));
            }
        });
    }
    
    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'transparent';
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections
        this.ctx.strokeStyle = this.connectionColor;
        this.ctx.lineWidth = 0.5; // Very fine lines
        
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dx = this.nodes[i].x - this.nodes[j].x;
                const dy = this.nodes[i].y - this.nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.connectionDistance) {
                    // Fade opacity based on distance
                    const opacity = (1 - distance / this.connectionDistance) * 0.2;
                    this.ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
                    this.ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
                    this.ctx.stroke();
                }
            }
        }
        
        // Draw nodes
        this.nodes.forEach(node => {
            this.ctx.fillStyle = this.nodeColor;
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Add a subtle glow effect to nodes
            this.ctx.strokeStyle = 'rgba(34, 211, 238, 0.3)';
            this.ctx.lineWidth = 0.5;
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius + 1.5, 0, Math.PI * 2);
            this.ctx.stroke();
        });
    }
    
    animate() {
        this.update();
        this.draw();
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const neuralCanvas = document.getElementById('neural-network-canvas');
    if (neuralCanvas) {
        new NeuralNetwork('neural-network-canvas');
    }
});
