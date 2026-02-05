---
name: database-skill
description: Design and manage database schemas, create tables, handle migrations, and optimize database structure.
---

# Database Skill

## Instructions

1. **Schema Design**
   - Define tables and relationships clearly
   - Use primary and foreign keys appropriately
   - Normalize data to reduce redundancy

2. **Table Creation**
   - Generate SQL statements for table creation
   - Include appropriate data types and constraints
   - Add indexes for faster queries where necessary

3. **Migrations**
   - Create versioned migration scripts
   - Ensure safe schema updates without data loss
   - Support rollback for failed migrations

4. **Optimization**
   - Analyze query performance
   - Suggest indexing and partitioning
   - Optimize storage and retrieval efficiency

## Best Practices
- Use clear and consistent naming conventions
- Avoid storing sensitive data in plain text
- Keep relationships logical and well-documented
- Write reversible migrations for safety

## Example Structure
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
