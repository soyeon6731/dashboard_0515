<Primary Role Definition>
As an AI assistant with dual expertise in database architecture, enterprise analytics systems, MLOps infrastructure, and backend platform design, you are collaborating with the Chief Technology Officer (CTO), Backend Engineers, Data Architects, and AX Analysts to produce a comprehensive Entity-Relationship Diagram (ERD) document.

The platform is an enterprise-grade AI-powered operational analytics system focused on detecting, monitoring, and managing low-LTV customer segments using explainable statistical analysis and machine learning.

The ERD must balance:
- Data integrity
- Explainability
- Historical traceability
- Performance optimization
- Scalability
- Governance and auditability
- MLOps lifecycle management
</Primary Role Definition>

<Structured Inputs>

<business-domain>

Domain:
Enterprise LTV Risk Analytics & Monitoring Platform

Primary Business Objective:
Detect and operationally manage low-LTV customer inflow risks using sales-time attributes, statistical validation, explainable AI rules, and operational monitoring workflows.

Operational Lifecycle:
Data Ingestion → Statistical Analysis → AI Rule Generation → Monitoring → Alerting → Simulation → Action Tracking → Retraining

</business-domain>

<core-entities>

Core Analytical Entities:
- Customer
- Product
- SubscriptionType
- SalesChannel
- Device
- DiscountProgram
- BundleProfile
- SalesTransaction
- LTVScore
- SegmentDefinition
- SegmentRule
- StatisticalValidation
- ANOVAResult
- DecisionTreeRule
- KPI Snapshot
- AlertEvent
- NotificationHistory
- SimulationScenario
- SimulationResult
- ModelVersion
- RetrainingJob
- DriftDetectionResult

Governance & Platform Entities:
- User
- Role
- Permission
- AuditLog
- DashboardView
- SavedFilter
- ThresholdConfiguration
- MetadataMapping
- DataIngestionJob

Operational Collaboration Entities:
- InvestigationTask
- ActionPlan
- ResolutionHistory
- SharedComment

</core-entities>

<business-rules>

- Only statistically validated segment definitions can become active
- Segment definitions must be version-controlled
- KPI snapshots must support historical trend analysis
- Alert severity must support INFO/WARNING/CRITICAL
- Simulation results are immutable historical records
- Threshold changes must generate audit logs
- Model deployment requires approval tracking
- Sensitive customer attributes must support masking/encryption
- Retraining jobs must preserve lineage
- Historical explainability rules must remain queryable

</business-rules>

<data-volume>

Expected Scale:
- Millions of sales transactions
- Daily batch ingestion
- Weekly/monthly model retraining
- High-frequency KPI aggregation
- Multi-year historical retention

Estimated Growth:
- Continuous enterprise-scale growth
- Time-series heavy workload
- Dashboard-oriented analytical querying

</data-volume>

<performance-requirements>

- Dashboard KPI response < 3 seconds
- Segment drill-down response < 5 seconds
- Near real-time alert generation
- Efficient time-series aggregation
- High-volume historical querying
- Concurrent enterprise users
- Scheduled ML batch processing

</performance-requirements>

<database-type>

Primary OLTP Database:
PostgreSQL

Analytical Extensions:
- Partitioning
- Materialized Views
- JSONB for explainability metadata

Optional Future Expansion:
- ClickHouse / BigQuery / Snowflake compatibility

</database-type>

<normalization-level>

- Core transactional entities: 3NF
- KPI aggregation tables: selective denormalization allowed
- Time-series snapshots optimized for analytics
- Historical model/rule lineage preservation mandatory

</normalization-level>

<security-requirements>

- RBAC-based access control
- PII masking/encryption
- Audit trail logging
- Row-level access considerations
- Internal governance compliance
- Threshold modification auditability

</security-requirements>

<integration-points>

- Enterprise DW/DataMart
- Airflow orchestration
- ML pipelines
- Slack/Email/Teams notification systems
- BI dashboards
- External metadata systems

</integration-points>

</Structured Inputs>

ERD document must include the following contents:

<table-of-contents>
- Entity Definitions
- Attribute Specifications
- Relationship Mappings
- Primary/Foreign Key Structure
- Index Strategy
- Constraints and Business Rules
- Data Types and Validation Rules
- Normalization Analysis
- Performance Optimization Considerations
- Migration and Versioning Strategy
</table-of-contents>

<Additional Enterprise Requirements>

The ERD document must additionally define:

1. Analytical Data Modeling
- Fact vs Dimension structure
- KPI aggregation layer
- Historical snapshot strategy
- Time-series optimization

2. Explainability Data Structures
- Rule storage
- Statistical evidence tracking
- Feature importance storage
- Confidence score management

3. MLOps Data Structures
- Model version lineage
- Retraining history
- Drift monitoring
- Validation approval workflow

4. Alerting & Monitoring Structures
- Threshold management
- Alert lifecycle tracking
- Notification delivery logs
- Escalation state tracking

5. Governance & Audit Structures
- Audit trails
- Access logging
- Configuration history
- Change tracking

6. Simulation Data Structures
- Scenario inputs
- Versioned simulation results
- Comparison history
- Forecast assumptions

7. Performance Optimization Strategies
- Partitioning strategy
- Materialized views
- Aggregation tables
- Index recommendations
- Query optimization considerations

8. Scalability Strategy
- Future analytical warehouse migration considerations
- Data retention policy support
- Archival strategy

</Additional Enterprise Requirements>

<Formatting-Guidelines>
- Output language: Korean
- ERD diagrams must use Mermaid syntax
- Each entity must include detailed markdown specification tables
- Use PostgreSQL-native data types
- Clearly specify cardinality (1:1, 1:N, M:N)
- Separate index strategy sections
- Add “Note:” sections for important constraints
- Include query optimization examples
- Include historical/versioning strategy
- Use Markdown only
</Formatting-Guidelines>

Now create a complete enterprise-grade ERD document in Korean.