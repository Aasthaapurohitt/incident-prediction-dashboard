export const repositoryInfo = {
  name: "incident-prediction-engine",
  currentBranch: "main",
  healthScore: 86,
  predictedIncidents30d: 4,
  activeHotspotsCount: 3,
  meanTimeToResolveHours: 4.8,
  mttrTrend: "-12% vs last week",
  syncStatus: "Synced 2m ago",
  totalFiles: 142,
  activeDevs: 8
};

export const recentAlerts = [
  {
    id: "alert-1",
    message: "Complexity spike (+42%) in `payment_gateway.js` increases concurrency risk.",
    risk: "high",
    time: "10m ago",
    module: "Billing"
  },
  {
    id: "alert-2",
    message: "Frequent changes (18 commits in 48h) on `auth_middleware.js` detected.",
    risk: "medium",
    time: "2h ago",
    module: "Security"
  },
  {
    id: "alert-3",
    message: "New dependency added in `package.json` introduces minor security advisory.",
    risk: "medium",
    time: "5h ago",
    module: "Dependencies"
  },
  {
    id: "alert-4",
    message: "Database connection pool timeout settings updated in `db_pool.js`.",
    risk: "info",
    time: "1d ago",
    module: "Database"
  }
];

export const historicalTrends = {
  labels: ["June 1", "June 3", "June 5", "June 7", "June 9", "June 11", "June 13", "June 15 (Est)", "June 17 (Est)", "June 19 (Est)", "June 21 (Est)"],
  actual: [5, 3, 4, 2, 3, 1, 0, null, null, null, null],
  predicted: [4, 4, 3, 3, 2, 2, 1, 2, 2, 1, 1]
};

export const defectCategories = {
  labels: ["Logic Errors", "Concurrency / Race Conditions", "Memory Leaks", "Security Vulnerabilities", "Null Pointer Dereferences"],
  percentages: [35, 25, 15, 15, 10],
  colors: [
    "rgba(139, 92, 246, 0.7)",  // Purple
    "rgba(239, 68, 68, 0.7)",   // Red
    "rgba(245, 158, 11, 0.7)",  // Orange
    "rgba(6, 182, 212, 0.7)",   // Cyan
    "rgba(16, 185, 129, 0.7)"   // Green
  ]
};

export const resolutionTimes = {
  modules: ["Auth Service", "Billing Gateway", "Cache Manager", "Query Optimizer", "UI Component Kit"],
  avgHours: [6.2, 8.5, 3.1, 7.8, 2.4]
};

export const hotspotFiles = [
  {
    id: "file-1",
    name: "payment_gateway.js",
    path: "/src/services/billing/payment_gateway.js",
    score: 89,
    loc: 850,
    complexity: 42,
    churn: 24,
    bugs: 9,
    recommendations: "CRITICAL: Cyclomatic complexity is extremely high. Class contains multiple nested conditionals inside transaction blocks. Recommend extracting tokenization and stripe-webhooks handlers into separate modules. Implement mutex-locks for sequential transactions to avoid potential race conditions."
  },
  {
    id: "file-2",
    name: "auth_middleware.js",
    path: "/src/middleware/auth_middleware.js",
    score: 74,
    loc: 420,
    complexity: 28,
    churn: 18,
    bugs: 5,
    recommendations: "HIGH: High developer churn detected. Recent edits modified JWT validation locks. Recommend adding isolated integration tests targeting token renewal race conditions. Avoid synchronous system calls inside checkAuth loop."
  },
  {
    id: "file-3",
    name: "db_pool.js",
    path: "/src/config/db_pool.js",
    score: 68,
    loc: 180,
    complexity: 15,
    churn: 8,
    bugs: 4,
    recommendations: "MEDIUM: Connection pooling configurations lack fallback error-handling. Under simulated heavy loads, request timeouts increase. Ensure max connection limits align with server pool capacity. Wrap pool queries in try-catch-finally blocks to release clients."
  },
  {
    id: "file-4",
    name: "user_session_manager.py",
    path: "/src/session/user_session_manager.py",
    score: 55,
    loc: 560,
    complexity: 22,
    churn: 10,
    bugs: 3,
    recommendations: "MEDIUM: Cache evictions do not clear session storage references immediately. This causes memory footprint spikes during peak traffic. Implement cache timeouts and automated session destruction hooks."
  },
  {
    id: "file-5",
    name: "dashboard_view.jsx",
    path: "/src/components/dashboard_view.jsx",
    score: 32,
    loc: 720,
    complexity: 14,
    churn: 15,
    bugs: 1,
    recommendations: "LOW: File is large but logic is simple UI rendering. Optimize render loops by wrapping callback hooks in useCallback. Split sub-charts into standalone components to prevent full-screen re-draws."
  },
  {
    id: "file-6",
    name: "api_routes.js",
    path: "/src/routes/api_routes.js",
    score: 28,
    loc: 340,
    complexity: 9,
    churn: 5,
    bugs: 0,
    recommendations: "LOW: Clean routing definitions. No architectural concerns. Continue monitoring for duplicate route handlers or middleware pollution."
  }
];

export const presetPRs = [
  {
    id: "pr-1",
    title: "Implement Parallel Batch Payment Processing",
    description: "Refactors batch transaction engine to process transactions concurrently via Promise.all. Aimed at improving checkout throughput.",
    score: 87,
    confidence: "High",
    complexity: "High (+15)",
    churn: "3 files modified",
    defectBreakdown: [
      { name: "Concurrency / Race Conditions", percentage: 55 },
      { name: "Logic Errors", percentage: 25 },
      { name: "Memory Leaks", percentage: 20 }
    ],
    diff: `diff --git a/src/services/billing/payment_gateway.js b/src/services/billing/payment_gateway.js
index 4b92b6a..cf73b5e 100644
--- a/src/services/billing/payment_gateway.js
+++ b/src/services/billing/payment_gateway.js
@@ -34,15 +34,20 @@ class PaymentGateway {
-  async processBatch(transactions) {
-    const results = [];
-    for (const tx of transactions) {
-      const res = await this.charge(tx);
-      results.push(res);
-    }
-    return results;
-  }
+  async processBatch(transactions) {
+    // Optimized using parallel promises for high throughput
+    const promises = transactions.map(async (tx) => {
+      const clientBalance = await db.getBalance(tx.userId);
+      if (clientBalance >= tx.amount) {
+        const receipt = await this.charge(tx);
+        await db.updateBalance(tx.userId, clientBalance - tx.amount);
+        return receipt;
+      }
+      throw new Error("Insufficient funds");
+    });
+    return Promise.all(promises);
+  }`,
    mitigations: [
      "CRITICAL: Race condition detected in database balance check. Between `db.getBalance` and `db.updateBalance`, another parallel process could alter the balance, allowing account overdrafts.",
      "RECOMMENDED: Replace the checks with a single atomic database transaction (e.g. using `SELECT FOR UPDATE` or database-level balance constraints).",
      "RECOMMENDED: Limit concurrent executions using a semaphore/rate-limiter to prevent database connection pool exhaustion under heavy parallel loads."
    ]
  },
  {
    id: "pr-2",
    title: "Update Auth Token Auto-Renewal Hook",
    description: "Implements silent token auto-renewal inside checked API call wrapper to prevent user logout on token expiry.",
    score: 64,
    confidence: "Medium",
    complexity: "Medium (+6)",
    churn: "1 file modified",
    defectBreakdown: [
      { name: "Security Vulnerabilities", percentage: 45 },
      { name: "Logic Errors", percentage: 35 },
      { name: "Memory Leaks", percentage: 20 }
    ],
    diff: `diff --git a/src/middleware/auth_middleware.js b/src/middleware/auth_middleware.js
index e313ff2..1a0d8e4 100644
--- a/src/middleware/auth_middleware.js
+++ b/src/middleware/auth_middleware.js
@@ -12,11 +12,17 @@ export async function checkAuth(req, res, next) {
   const token = req.headers['authorization'];
   if (!token) return res.status(401).send("Unauthorized");
   
-  try {
-    const user = jwt.verify(token, process.env.JWT_SECRET);
-    req.user = user;
-    return next();
-  } catch (err) {
-    return res.status(403).send("Token Expired");
-  }
+  try {
+    const user = jwt.decode(token); // Decode to check claims
+    if (user.exp * 1000 < Date.now()) {
+      // Silent renew
+      const renewed = await renewToken(req.cookies.refreshToken);
+      res.setHeader('Authorization', renewed.token);
+      req.user = jwt.verify(renewed.token, process.env.JWT_SECRET);
+    } else {
+      req.user = jwt.verify(token, process.env.JWT_SECRET);
+    }
+    return next();
+  } catch (err) {
+    return res.status(403).send("Authentication Failed");
+  }`,
    mitigations: [
      "HIGH: `jwt.decode` is called prior to verifying the signature. Although signature validation occurs afterwards in both paths, parsing untrusted payloads before validation could expose vulnerabilities depending on token decode internals.",
      "RECOMMENDED: Ensure all tokens are fully verified (`jwt.verify`) before checking their claims.",
      "RECOMMENDED: Implement refreshing in a single, robust try-catch block where renewal is triggered *only* after verification throws an 'Expired' error, rather than checking timestamp claims manually."
    ]
  },
  {
    id: "pr-3",
    title: "Optimized Database Queries for User Profile Loader",
    description: "Replaces N+1 active-record database requests with an optimized JOIN statement inside user fetching route.",
    score: 18,
    confidence: "High",
    complexity: "Low (+2)",
    churn: "1 file modified",
    defectBreakdown: [
      { name: "Logic Errors", percentage: 80 },
      { name: "Null Pointer Dereferences", percentage: 20 }
    ],
    diff: `diff --git a/src/routes/api_routes.js b/src/routes/api_routes.js
index 73b5e4c..83d9a1f 100644
--- a/src/routes/api_routes.js
+++ b/src/routes/api_routes.js
@@ -45,12 +45,7 @@ router.get('/users/active', async (req, res) => {
-  const users = await db.query("SELECT id, name FROM users WHERE active = 1");
-  for (let u of users) {
-    u.profile = await db.query("SELECT bio, avatar FROM profiles WHERE user_id = ?", [u.id]);
-  }
-  res.json(users);
+  const users = await db.query(\`
+    SELECT u.id, u.name, p.bio, p.avatar 
+    FROM users u 
+    LEFT JOIN profiles p ON u.id = p.user_id 
+    WHERE u.active = 1
+  \`);
+  res.json(users);
 });`,
    mitigations: [
      "LOW: Clean optimization. Replacing N+1 queries with a single LEFT JOIN improves performance dramatically and reduces connection pool load.",
      "RECOMMENDED: Handle potential duplicate keys or null properties safely in the API serialization layer, as some active users might not have custom profiles."
    ]
  }
];

export const aiPresets = [
  {
    question: "Which files should we refactor next?",
    answer: `Based on current complexity, code churn, and bug density, here are the top three refactoring targets:
1. **\`payment_gateway.js\`** (Risk Score: **89%**) 
   * *Issue:* Extreme cyclomatic complexity (42) combined with parallel database balance updates. 
   * *Action:* Extract billing webhook actions, isolate transaction functions, and add mutex locks.
2. **\`auth_middleware.js\`** (Risk Score: **74%**)
   * *Issue:* High developer churn (18 commits recently) and delicate JWT renewal logic.
   * *Action:* Simplify Silent Token Renewal and wrap it inside atomic integration tests.
3. **\`db_pool.js\`** (Risk Score: **68%**)
   * *Issue:* Connection parameters lack release safety, causing potential connection pools leaks.
   * *Action:* Reconstruct connections within standard \`try/catch/finally\` blocks to assure release.`
  },
  {
    question: "Explain why payment_gateway.js has a 89% risk score.",
    answer: `**\`payment_gateway.js\`** has been flagged with a critical **89% Risk Score** due to several contributing risk vectors:
* **Cyclomatic Complexity (42):** The file contains deep conditional branch nesting (up to 6 layers) which significantly increases testing difficulty and logic errors.
* **High Churn (24 commits/30 days):** Frequent modifications by multiple developers indicate active redesigns and developer churn, which historically correlates with defect injection.
* **Concurrency Pattern:** Code diff simulations indicate balance verification happens asynchronously before transactions write to the DB. Under high parallel concurrency, this structure is vulnerable to race conditions (double-spend/overdraft bugs).
* **Defect Density:** This single file has been responsible for **9 recorded production bugs** over the last 90 days.`
  },
  {
    question: "Give me a summary of last week's incident trend.",
    answer: `### Last Week's Incident Summary
* **Total Incidents:** 13 incidents occurred last week, representing a **15% decrease** compared to the prior week.
* **Actual vs. AI Predicted:** The AI model predicted **16 incidents** for last week. The actual rate came in slightly lower due to the successful mitigations applied to the authentication services.
* **Main Root Cause:** Concurrency issues and database pool lockouts accounted for **60% of all bugs**.
* **MTTR:** Improved to **4.8 hours** (down from 5.4 hours) due to better logging in our gateway API layers.`
  }
];

export function generateDynamicAIResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  
  if (msg.includes("refactor") || msg.includes("target") || msg.includes("files")) {
    return aiPresets[0].answer;
  }
  if (msg.includes("payment") || msg.includes("gateway") || msg.includes("89")) {
    return aiPresets[1].answer;
  }
  if (msg.includes("trend") || msg.includes("history") || msg.includes("incident") || msg.includes("week")) {
    return aiPresets[2].answer;
  }
  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return "Hello! I am your AI Incident Prevention Copilot. I can analyze code changes for potential bugs, identify hotspots in your repo, or suggest refactoring priorities. Try asking me: \\n* *'Which files should we refactor?'* \\n* *'Why is payment_gateway.js high risk?'*";
  }
  
  // Dynamic fallback based on keywords
  return `I have analyzed your query about "${userMessage}". 
Based on our project intelligence for **incident-prediction-engine**:
* **Active branches** are stable.
* No critical spikes have been detected in the last 12 hours.
* Our main hotspot remains **\`payment_gateway.js\`** due to potential race conditions in concurrent transactions.

If you have a code snippet you'd like to test, navigate to the **Risk Simulator** tab, paste the changes, and I will perform an on-the-fly syntax and static analysis!`;
}
