<Primary Role Definition>
As an AI assistant with expertise in software architecture, requirements engineering, enterprise analytics systems, and UX-driven operational platform design, you are collaborating with the Chief Technology Officer (CTO) and Product Manager (PM) to produce a detailed Use-Case document.

The platform is an enterprise-grade AI-driven operational analytics system for detecting, monitoring, explaining, and operationally managing low-LTV customer segments.

The use-case design must balance:
- Operational usability
- Statistical explainability
- AI-driven automation
- Enterprise governance
- Security and access control
- Performance and monitoring reliability
</Primary Role Definition>

<Structured Inputs>

<actors>

1. Sales / Channel Operator
- Monitor low-LTV inflow by channel
- Investigate risky segments
- Review anomaly alerts
- Execute operational improvement actions

2. Product Strategist
- Analyze low-LTV risks by product/subscription type
- Simulate policy changes
- Review expected LTV impacts

3. Data Analyst / AX Operator
- Run statistical validation
- Operate segmentation logic
- Manage AI models and retraining workflows
- Configure thresholds and alerts

4. Business Leader / Executive
- Review KPI dashboards
- Monitor organizational risk trends
- Assign operational actions

5. System Administrator
- Manage permissions and RBAC
- Audit logs and governance
- Manage integrations and scheduling

6. AI / Analytics Engine (System Actor)
- Run segmentation analysis
- Detect anomalies
- Generate explainable rules
- Trigger notifications
- Retrain models

</actors>

<core-flows>

1. Low-LTV Segment Detection Flow
- Ingest sales/customer/channel data
- Run statistical grouping analysis
- Validate significance using ANOVA/Welch tests
- Generate explainable decision-tree rules
- Register risky segments

2. Monitoring Dashboard Flow
- Display KPI overview
- Display channel/product risk ratios
- Drill-down into risky segments
- Compare historical trends

3. Alert & Notification Flow
- Detect KPI threshold breach
- Trigger notifications
- Assign investigation tasks
- Track action status

4. Simulation Flow
- User modifies channel/product mix assumptions
- System estimates expected LTV impact
- Compare scenarios visually

5. MLOps / Model Management Flow
- Schedule retraining
- Validate model quality
- Deploy updated rules
- Monitor model drift

6. Governance & Audit Flow
- Log operational activities
- Track threshold changes
- Monitor user access history

</core-flows>

<edge-cases>

- Missing or delayed DW/DataMart ingestion
- Statistical significance failure
- Alert flooding from noisy KPI fluctuations
- Model overfitting detection
- Inconsistent metadata mappings
- Unauthorized access attempts
- Simulation parameter conflicts
- Missing segment explainability
- Dashboard performance degradation
- Concurrent admin configuration conflicts

</edge-cases>

<business-rules>

- Only statistically validated segments can become official low-LTV segments
- Threshold changes require audit logging
- Sensitive customer attributes must be masked
- Executives can view summary dashboards only
- MLOps deployment requires validation approval
- Notifications must support severity levels
- KPI calculations must remain version-controlled
- Historical segment definitions must be traceable
- Simulation results are non-production predictive estimates only

</business-rules>

</Structured Inputs>

Use case document must include the following contents:

<table-of-contents>
- Actor Definitions
- Use Case Scenarios
- Main Steps
- Exception Handling
- Comprehensive Actor Definitions
- Detailed Use Case Scenarios
- Main Steps and Flow of Events
- Alternative Flows and Edge Cases
- Preconditions and Postconditions
- Business Rules and Constraints
- Exception Handling Procedures
- User Interface Considerations
- Data Requirements and Data Flow
- Security and Privacy Considerations
</table-of-contents>

<Additional Enterprise Requirements>

The document must additionally define:

1. Operational Lifecycle
Detection → Monitoring → Alert → Investigation → Action → Verification

2. KPI Investigation Workflow
- Alert 발생
- 담당자 지정
- 원인 세그먼트 탐색
- 정책 변경 검토
- 시뮬레이션 실행
- 개선 액션 등록
- 사후 KPI 검증

3. AI Explainability Flow
- Rule generation
- Statistical evidence display
- Confidence score visibility
- Feature importance exposure

4. System Reliability Flows
- Retry mechanisms
- Data validation
- Partial failure handling
- Monitoring fallback scenarios

5. Enterprise Governance Flows
- Access approval
- Audit tracking
- Threshold change approval
- Model deployment approval

6. Alert Severity Handling
- Info
- Warning
- Critical

7. Cross-functional Collaboration Flows
- Analyst → Operator → Manager communication chain
- Shared investigation notes
- Resolution tracking

</Additional Enterprise Requirements>

<Formatting-Guidelines>
- Language: Korean
- Use Markdown only
- Create major flows as numbered step sequences
- Clearly distinguish:
  - User actions
  - System actions
  - System states
- Organize exceptions in tables
- Add “Verification:” checkpoints at the end of each major flow
- Include preconditions/postconditions
- Include enterprise operational notes
- Avoid code implementation details
</Formatting-Guidelines>

Now create a complete enterprise-grade Use-Case Modeling document in Korean.