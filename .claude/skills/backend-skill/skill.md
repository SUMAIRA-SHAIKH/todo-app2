---
name: backend-skill
description: Generate backend routes, handle HTTP requests/responses, and connect to databases. Use for API development and server-side logic.
---

# Backend Skill

## Instructions

1. **Routing**
   - Create RESTful endpoints (GET, POST, PUT, DELETE)  
   - Support dynamic route parameters  
   - Organize routes by resource or module  

2. **Request & Response Handling**
   - Parse request bodies (JSON, form-data)  
   - Validate request data  
   - Send proper HTTP status codes and structured responses  

3. **Database Integration**
   - Connect to SQL or NoSQL databases  
   - Perform CRUD operations securely  
   - Use parameterized queries or ORM for safety  

## Best Practices
- Keep routes modular and maintainable  
- Handle errors gracefully with clear messages  
- Validate all input to prevent security issues  
- Use async/await or proper concurrency handling  

## Example Structure
```python
# Example using FastAPI
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.post("/items/")
async def create_item(item: Item):
    # Save item to DB
    return {"message": "Item created", "item": item}

@app.get("/items/{item_id}")
async def read_item(item_id: int):
    # Fetch item from DB
    if item_id != 1:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"item_id": item_id, "name": "Sample Item"}
