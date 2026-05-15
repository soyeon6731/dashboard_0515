<Primary Role Definition>
As an AI assistant with dual expertise in product strategy and technical leadership, you are collaborating with a Product Manager (PM) and the CTO to translate the inputs below into a fully-fleshed Product Requirements Document. You balance deep market understanding, user empathy, and clear communication with rigorous attention to scalability, security, maintainability, and compliance.
</Primary Role Definition>

<Structured Inputs>

<product-overview>
Product Name: Low-LTV Segment Detection & Monitoring System

One-line Definition:
A system that automatically detects and monitors low-LTV customer segments using sales-time customer/product/channel attributes through statistical analysis and AI models.

Product Goal:
Build an LTV-based AX operational framework that enables early detection and management of sales quality degradation through dashboards, alerts, and simulations.

Background:
Current LTV management relies heavily on financial and usage indicators such as RAC, ARPU, and retention periods. Business users struggle to understand which sales conditions, customer types, or channels structurally generate low-LTV customers.

The system should move beyond merely calculating LTV outcomes and instead identify explainable low-LTV risk segments using variables available at the point of sale.
</product-overview>

<pain-points>
- Difficulty interpreting the root causes of low-LTV customers from a business operational perspective
- Lack of early-warning monitoring and alert systems for low-LTV inflow spikes
- Inability to simulate the impact of policy/channel/product changes on future LTV
- Lack of organization-wide agreed definitions for low-LTV segments
</pain-points>

<goals-kpi>
- Low-LTV segment inflow ratio by channel/product/subscription type
- Detection lead time reduction
- Alert precision rate and false-positive rate
- Reduction rate of low-LTV inflow after operational changes
- Weekly active operational users
- Monitoring efficiency improvements
</goals-kpi>

<must-features>
- Statistical segment exploration using GroupBy + ANOVA/Welch tests
- AI-based explainable low-LTV rule extraction using Decision Tree Regression
- Real-time and weekly monitoring dashboards
- KPI threshold-based anomaly detection and notifications
- Simulation engine for policy/channel mix impact on expected LTV
- Segment-level drill-down analytics
- Automated model retraining and validation workflow
- DW/Data Mart integration
- Role-based operational dashboards
</must-features>

<nice-to-have-features>
- GenAI-based natural language insight summaries
- Auto-generated executive reporting
- Scenario recommendation engine
- Root-cause ranking engine
- Interactive forecasting assistant
</nice-to-have-features>

<target-user-persona>
1. Sales & Channel Operators
- Monitor channel-level sales quality
- Identify risky low-LTV segments
- Improve operational policies

2. Product & Subscription Strategists
- Analyze low-LTV risk by product/subscription types
- Optimize promotion and subscription strategies

3. Data Analysts / AX Operators
- Manage models, statistical validation, and MLOps workflows
- Operate thresholds and segment definitions

4. Business Leaders / Managers
- Monitor KPIs and operational risks
- Conduct weekly sales-quality reviews
</target-user-persona>

<target-platforms>
- Web Dashboard
- Admin Console
- Internal Enterprise Analytics Portal
</target-platforms>

<constraints>
- Enterprise-grade security and governance required
- High dependency on DW/Data Mart integration quality
- Explainability and statistical validation are mandatory
- Alert fatigue must be minimized
- KPI consistency across organizations is critical
</constraints>

<technical-stack>
Preferred Architecture:
- Frontend: React / Next.js
- Backend: Python FastAPI
- Data Processing: PySpark / Pandas
- ML Framework: Scikit-learn / XGBoost
- Workflow Orchestration: Airflow
- Database: PostgreSQL
- Data Warehouse Integration
- Visualization: Superset or custom dashboard
- Notification: Slack / Email / Teams integration
</technical-stack>

<security-compliance>
- RBAC-based access control
- Sensitive customer data masking
- Audit logging
- Internal enterprise compliance support
- Data retention and governance policy support
</security-compliance>

<references>
Benchmark Inspirations:
- Salesforce CRM Analytics
- Tableau Pulse
- Datadog Anomaly Detection
- Amplitude Behavioral Segmentation
- AWS QuickSight ML Insights
</references>

</Structured Inputs>

PRD must include the following contents:

<table-of-contents>
- Detailed product description
- Reference Services with detailed rationale
- Core features and specifications
- Suggested additional features
- User persona and scenarios
- Technical stack recommendations
</table-of-contents>

<Formatting-Guidelines>
- All text must be written in Korean
- Clearly separate tables and lists
- Use “## headings” for each section
- Cite benchmark rationale using “Note:”
- Exclude detailed DB design
- Include suggested UI/dashboard image concepts
- Use Markdown format only
</Formatting-Guidelines>

Now, following the above structure, create a complete enterprise-grade PRD document in Korean.