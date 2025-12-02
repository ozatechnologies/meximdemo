import { serveDir } from "https://deno.land/std@0.208.0/http/file_server.ts";

const port = 3000;

Deno.serve(
  { port },
  (req: Request) => {
    const pathname = new URL(req.url).pathname;
    
    // Try to serve the file first
    if (pathname !== "/" && pathname !== "") {
      return serveDir(req, {
        fsRoot: "client/dist",
        showIndex: false,
        enableCors: true,
      }).catch(() => {
        // If file not found, fall back to index.html for SPA routing
        return serveDir(new Request(new URL("/index.html", req.url)), {
          fsRoot: "client/dist",
          showIndex: true,
          enableCors: true,
        });
      });
    }
    
    // Serve index.html for root
    return serveDir(req, {
      fsRoot: "client/dist",
      showIndex: true,
      enableCors: true,
    });
  }
);

console.log(`Server running at http://localhost:${port}`);
