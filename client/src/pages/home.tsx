import { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RotateCcw, Sparkles } from 'lucide-react';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentResult, setCurrentResult] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);

  // Wheel configuration
  const SEGMENTS = 100;
  const SEGMENT_ANGLE = 360 / SEGMENTS; // 3.6 degrees per segment
  const RADIUS = 160;
  const CENTER_X = 175;
  const CENTER_Y = 175;

  // Colors for segments (alternating for visibility)
  const colors = ['hsl(245, 58%, 95%)', 'hsl(245, 58%, 90%)', 'hsl(245, 58%, 85%)', 'hsl(245, 58%, 80%)'];

  // Draw the spinning wheel with 100 numbered segments
  const drawWheel = useCallback((highlightSegment: number | null = null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw ClickUp unicorn background (gradient placeholder)
    ctx.save();
    ctx.beginPath();
    ctx.arc(CENTER_X, CENTER_Y, RADIUS - 10, 0, 2 * Math.PI);
    ctx.clip();
    
    // Unicorn-themed gradient background
    const gradient = ctx.createRadialGradient(CENTER_X, CENTER_Y, 0, CENTER_X, CENTER_Y, RADIUS);
    gradient.addColorStop(0, 'hsl(330, 100%, 95%)');
    gradient.addColorStop(0.3, 'hsl(280, 100%, 90%)');
    gradient.addColorStop(0.6, 'hsl(260, 80%, 85%)');
    gradient.addColorStop(1, 'hsl(245, 70%, 80%)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    // Draw segments
    for (let i = 0; i < SEGMENTS; i++) {
      const startAngle = (i * SEGMENT_ANGLE - 90) * (Math.PI / 180);
      const endAngle = ((i + 1) * SEGMENT_ANGLE - 90) * (Math.PI / 180);
      
      ctx.beginPath();
      ctx.arc(CENTER_X, CENTER_Y, RADIUS, startAngle, endAngle);
      ctx.lineTo(CENTER_X, CENTER_Y);
      ctx.closePath();

      // Highlight winning segment
      if (highlightSegment !== null && i === highlightSegment) {
        ctx.fillStyle = 'hsl(330, 81%, 60%)'; // ClickUp pink
      } else {
        ctx.fillStyle = colors[i % colors.length];
      }
      
      ctx.fill();
      ctx.strokeStyle = 'hsl(0, 0%, 100%)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw numbers
      const textAngle = startAngle + (SEGMENT_ANGLE / 2) * (Math.PI / 180);
      const textX = CENTER_X + Math.cos(textAngle) * (RADIUS - 25);
      const textY = CENTER_Y + Math.sin(textAngle) * (RADIUS - 25);
      
      ctx.save();
      ctx.translate(textX, textY);
      ctx.rotate(textAngle + Math.PI / 2);
      ctx.fillStyle = highlightSegment === i ? 'hsl(0, 0%, 100%)' : 'hsl(215, 28%, 17%)';
      ctx.font = 'bold 9px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((i + 1).toString(), 0, 0);
      ctx.restore();
    }

    // Draw center circle
    ctx.beginPath();
    ctx.arc(CENTER_X, CENTER_Y, 20, 0, 2 * Math.PI);
    ctx.fillStyle = 'hsl(245, 58%, 51%)'; // ClickUp purple
    ctx.fill();
    ctx.strokeStyle = 'hsl(0, 0%, 100%)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Add small unicorn emoji in center
    ctx.fillStyle = 'hsl(0, 0%, 100%)';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🦄', CENTER_X, CENTER_Y);
  }, []);

  // Generate random number and calculate spin rotation
  const getRandomResult = () => Math.floor(Math.random() * 100) + 1;

  const calculateSpinRotation = (targetNumber: number) => {
    const targetSegment = targetNumber - 1;
    const targetAngle = targetSegment * SEGMENT_ANGLE + (SEGMENT_ANGLE / 2);
    const finalAngle = 360 - targetAngle; // Reverse because wheel spins clockwise
    const extraSpins = Math.floor(Math.random() * 5 + 8) * 360; // 8-12 full rotations
    return finalAngle + extraSpins;
  };

  // Spin animation with realistic physics
  const spinWheel = async () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setShowResult(false);
    const result = getRandomResult();
    const rotation = calculateSpinRotation(result);
    
    // Animate the wheel
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.transition = 'transform 4s cubic-bezier(0.23, 1, 0.32, 1)';
      canvas.style.transform = `rotate(${spinAngle + rotation}deg)`;
      setSpinAngle(prev => prev + rotation);
    }
    
    // Complete spin after animation
    setTimeout(() => {
      setCurrentResult(result);
      setIsSpinning(false);
      setShowResult(true);
      
      // Redraw wheel with highlighted segment
      const winningSegment = result - 1;
      drawWheel(winningSegment);
    }, 4000);
  };

  const resetWheel = () => {
    setShowResult(false);
    setCurrentResult(null);
    drawWheel();
    
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.transition = 'none';
      canvas.style.transform = 'rotate(0deg)';
      setSpinAngle(0);
    }
  };

  // Initialize wheel on component mount
  useEffect(() => {
    drawWheel();
  }, [drawWheel]);

  // Handle responsive canvas sizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const container = canvas.parentElement;
        if (container) {
          const size = Math.min(container.offsetWidth - 40, 350);
          canvas.style.width = `${size}px`;
          canvas.style.height = `${size}px`;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      {/* Header */}
      <header className="text-center py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-clickup-purple to-clickup-pink flex items-center justify-center text-2xl shadow-lg">
            🦄
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-clickup-dark mb-2">
            ClickUp Spinning Wheel
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            Spin to win a random number between 1 and 100!
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 pb-12">
        
        {/* Spinning Wheel */}
        <div className="text-center mb-12">
          <div className="relative flex items-center justify-center mb-8" data-testid="wheel-container">
            {/* Pointer/Indicator */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-20">
              <svg width="30" height="40" viewBox="0 0 30 40" fill="none" className="drop-shadow-lg">
                <path d="M15 0L25 20H5L15 0Z" fill="hsl(330, 81%, 60%)" stroke="hsl(0, 0%, 100%)" strokeWidth="2"/>
                <circle cx="15" cy="25" r="8" fill="hsl(0, 0%, 100%)" stroke="hsl(330, 81%, 60%)" strokeWidth="3"/>
              </svg>
            </div>
            
            {/* Canvas Wheel */}
            <canvas 
              ref={canvasRef}
              className={`rounded-full shadow-lg border-8 border-white ${isSpinning ? 'shadow-2xl' : ''}`}
              width="350" 
              height="350"
              role="img" 
              aria-label="Spinning wheel with numbers 1 to 100"
              data-testid="wheel-canvas"
            />
          </div>

          {/* Spin Button */}
          <Button 
            onClick={spinWheel}
            disabled={isSpinning}
            className="bg-clickup-purple hover:bg-purple-600 text-white font-bold py-4 px-12 rounded-full text-xl shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            data-testid="button-spin"
          >
            <span className="flex items-center space-x-3">
              <RotateCcw className={`w-6 h-6 ${isSpinning ? 'animate-spin' : ''}`} />
              <span>{isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL'}</span>
            </span>
          </Button>

          {/* Loading State */}
          {isSpinning && (
            <div className="mt-6" data-testid="loading-state">
              <div className="flex items-center justify-center space-x-2 text-clickup-purple">
                <RotateCcw className="animate-spin h-6 w-6" />
                <span className="font-semibold">Spinning...</span>
              </div>
            </div>
          )}
        </div>

        {/* Result Display */}
        {showResult && currentResult && (
          <div className="text-center" data-testid="result-section">
            <Card className={`max-w-sm mx-auto bg-gradient-to-br from-clickup-purple to-clickup-pink text-white shadow-2xl transform transition-all duration-600 ${showResult ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <Sparkles className="w-6 h-6" />
                  <h3 className="text-2xl font-bold">Winner!</h3>
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="text-6xl font-black" data-testid="text-winning-number">
                  {currentResult}
                </div>
                <p className="text-lg opacity-90">Congratulations on your lucky number!</p>
                <Button 
                  onClick={resetWheel}
                  className="bg-white text-clickup-purple font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  data-testid="button-spin-again"
                >
                  Spin Again
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Instructions */}
        <Card className="mt-16 max-w-2xl mx-auto">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-clickup-dark mb-6 text-center">How to Play</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-clickup-purple rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">1</div>
                <h3 className="font-semibold text-clickup-dark">Click Spin</h3>
                <p className="text-gray-600 text-sm">Press the spin button to start the wheel spinning</p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-clickup-pink rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">2</div>
                <h3 className="font-semibold text-clickup-dark">Watch & Wait</h3>
                <p className="text-gray-600 text-sm">The wheel will spin and gradually slow down</p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">3</div>
                <h3 className="font-semibold text-clickup-dark">Get Result</h3>
                <p className="text-gray-600 text-sm">See your random number between 1-100</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </main>

      {/* Footer */}
      <footer className="text-center py-8 px-4 bg-white border-t border-gray-200">
        <p className="text-gray-600">
          Powered by ClickUp • Built with ❤️ for random number generation
        </p>
      </footer>
    </div>
  );
}
