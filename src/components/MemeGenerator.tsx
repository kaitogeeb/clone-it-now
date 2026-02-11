import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Wand2 } from "lucide-react";

const MemeGenerator = () => {
  const [leftText, setLeftText] = useState("");
  const [middleText, setMiddleText] = useState("");
  const [rightText, setRightText] = useState("");
  const [generated, setGenerated] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateMeme = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 600;

    // Background
    ctx.fillStyle = "#0a0a0f";
    ctx.fillRect(0, 0, 800, 600);

    // Dragon emoji placeholder
    ctx.font = "120px serif";
    ctx.textAlign = "center";
    ctx.fillText("🐉", 400, 320);

    // Text styling
    ctx.font = "bold 28px 'Space Grotesk', sans-serif";
    ctx.fillStyle = "#f5c542";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 3;
    ctx.textAlign = "center";

    if (leftText) {
      ctx.strokeText(leftText, 150, 560);
      ctx.fillText(leftText, 150, 560);
    }
    if (middleText) {
      ctx.strokeText(middleText, 400, 560);
      ctx.fillText(middleText, 400, 560);
    }
    if (rightText) {
      ctx.strokeText(rightText, 650, 560);
      ctx.fillText(rightText, 650, 560);
    }

    setGenerated(true);
  }, [leftText, middleText, rightText]);

  const downloadMeme = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "silly-dragon-meme.png";
    link.href = canvas.toDataURL();
    link.click();
  }, []);

  return (
    <section id="meme" className="py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient-gold">Meme Generator</span>
          </h2>
          <p className="text-muted-foreground">
            Create your own Silly Dragon memes
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="left" className="text-xs text-muted-foreground">Left Caption</Label>
              <Input
                id="left"
                value={leftText}
                onChange={(e) => setLeftText(e.target.value)}
                placeholder="Left text"
                className="bg-card border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="middle" className="text-xs text-muted-foreground">Middle Caption</Label>
              <Input
                id="middle"
                value={middleText}
                onChange={(e) => setMiddleText(e.target.value)}
                placeholder="Middle text"
                className="bg-card border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="right" className="text-xs text-muted-foreground">Right Caption</Label>
              <Input
                id="right"
                value={rightText}
                onChange={(e) => setRightText(e.target.value)}
                placeholder="Right text"
                className="bg-card border-border"
              />
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Button
              onClick={generateMeme}
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 font-semibold"
            >
              <Wand2 className="w-4 h-4 mr-2" /> Generate
            </Button>
            {generated && (
              <Button
                onClick={downloadMeme}
                variant="outline"
                className="rounded-full border-border text-foreground hover:bg-secondary px-8 font-semibold"
              >
                <Download className="w-4 h-4 mr-2" /> Download
              </Button>
            )}
          </div>

          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              className="w-full max-w-lg rounded-xl border border-border/50 bg-card"
              width={800}
              height={600}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemeGenerator;
