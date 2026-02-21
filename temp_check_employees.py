import asyncio
import sys
from pprint import pprint

sys.path.insert(0, 'backend')

from app.core.database import connect_to_mongo, get_database, database


async def main():
    await connect_to_mongo()
    db = get_database()
    doc = await db['Employees'].find_one({})
    if not doc:
        print('No doc found')
    else:
        pprint(doc)
    if database.client:
        database.client.close()

asyncio.run(main())
