import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "X-Admin-Token"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize admin user on startup
async function initializeAdmin() {
  try {
    const adminUser = await kv.get("admin:user");
    console.log("Checking for admin user:", adminUser);
    
    if (!adminUser) {
      // Create default admin user
      await kv.set("admin:user", {
        username: "desandu",
        password: "Desa1234",
      });
      console.log("Admin user created successfully");
    } else {
      console.log("Admin user already exists");
    }
  } catch (error) {
    console.error("Error initializing admin:", error);
  }
}

// Call initialization
await initializeAdmin();

// Health check endpoint
app.get("/make-server-4e697efb/health", (c) => {
  return c.json({ status: "ok" });
});

// Admin login endpoint
app.post("/make-server-4e697efb/admin/login", async (c) => {
  try {
    const { username, password } = await c.req.json();
    console.log("Login attempt for username:", username);
    
    const adminUser = await kv.get("admin:user");
    console.log("Admin user from database:", adminUser);

    if (!adminUser) {
      console.log("No admin user found in database");
      return c.json({ error: "Invalid credentials" }, 401);
    }

    if (adminUser.username !== username) {
      console.log("Username mismatch:", adminUser.username, "vs", username);
      return c.json({ error: "Invalid credentials" }, 401);
    }

    if (adminUser.password !== password) {
      console.log("Password mismatch");
      return c.json({ error: "Invalid credentials" }, 401);
    }

    // Generate a simple token (in production, use JWT or secure session tokens)
    const token = `admin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Store session token
    await kv.set(`admin:session:${token}`, {
      username,
      createdAt: new Date().toISOString(),
    });

    console.log("Login successful for:", username);
    return c.json({ success: true, token });
  } catch (error) {
    console.error("Login error:", error);
    return c.json({ error: "Login failed" }, 500);
  }
});

// Admin token verification endpoint
app.get("/make-server-4e697efb/admin/verify", async (c) => {
  try {
    const token = c.req.header("X-Admin-Token");

    if (!token) {
      return c.json({ error: "No token provided" }, 401);
    }

    const session = await kv.get(`admin:session:${token}`);

    if (!session) {
      return c.json({ error: "Invalid token" }, 401);
    }

    return c.json({ success: true, username: session.username });
  } catch (error) {
    console.error("Verification error:", error);
    return c.json({ error: "Verification failed" }, 500);
  }
});

// Admin logout endpoint
app.post("/make-server-4e697efb/admin/logout", async (c) => {
  try {
    const token = c.req.header("X-Admin-Token");

    if (token) {
      await kv.del(`admin:session:${token}`);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Logout error:", error);
    return c.json({ error: "Logout failed" }, 500);
  }
});

// Get all submissions
app.get("/make-server-4e697efb/submissions", async (c) => {
  try {
    const submissions = await kv.getByPrefix("submission:");
    return c.json({ submissions });
  } catch (error) {
    console.error("Error fetching submissions:", error);
    return c.json({ error: "Failed to fetch submissions" }, 500);
  }
});

// Create a new submission
app.post("/make-server-4e697efb/submissions", async (c) => {
  try {
    const body = await c.req.json();
    const submissionId = `submission:${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const submission = {
      id: submissionId,
      ...body,
      status: "pending",
      submittedAt: new Date().toISOString(),
    };

    await kv.set(submissionId, submission);
    
    return c.json({ success: true, submission });
  } catch (error) {
    console.error("Error creating submission:", error);
    return c.json({ error: "Failed to create submission" }, 500);
  }
});

// Approve a submission
app.post("/make-server-4e697efb/submissions/:id/approve", async (c) => {
  try {
    const submissionId = c.req.param("id");
    const submission = await kv.get(submissionId);

    if (!submission) {
      return c.json({ error: "Submission not found" }, 404);
    }

    const updatedSubmission = {
      ...submission,
      status: "approved",
      approvedAt: new Date().toISOString(),
    };

    await kv.set(submissionId, updatedSubmission);
    
    return c.json({ success: true, submission: updatedSubmission });
  } catch (error) {
    console.error("Error approving submission:", error);
    return c.json({ error: "Failed to approve submission" }, 500);
  }
});

// Reject a submission
app.post("/make-server-4e697efb/submissions/:id/reject", async (c) => {
  try {
    const submissionId = c.req.param("id");
    const submission = await kv.get(submissionId);

    if (!submission) {
      return c.json({ error: "Submission not found" }, 404);
    }

    const updatedSubmission = {
      ...submission,
      status: "rejected",
      rejectedAt: new Date().toISOString(),
    };

    await kv.set(submissionId, updatedSubmission);
    
    return c.json({ success: true, submission: updatedSubmission });
  } catch (error) {
    console.error("Error rejecting submission:", error);
    return c.json({ error: "Failed to reject submission" }, 500);
  }
});

// Get approved destinations
app.get("/make-server-4e697efb/approved-destinations", async (c) => {
  try {
    const submissions = await kv.getByPrefix("submission:");
    const approved = submissions.filter((s: any) => s.status === "approved");
    return c.json({ destinations: approved });
  } catch (error) {
    console.error("Error fetching approved destinations:", error);
    return c.json({ error: "Failed to fetch approved destinations" }, 500);
  }
});

Deno.serve(app.fetch);