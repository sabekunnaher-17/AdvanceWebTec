# Genuine Postman evidence

These seven fresh Postman captures belong to Sabekunnaher Antora's project at `http://127.0.0.1:3001`. They were created on 28 October 2026 (Asia/Dhaka), exported as true PNG files, opened individually, and checked for readable method, full request URL, actual HTTP status and response body. POST and PATCH also show their JSON bodies. Each image is 1280 by 752 pixels. No screenshot from the earlier submission was reused.

| Screenshot | Verified evidence |
| --- | --- |
| [01-create.png](01-create.png) | POST /products with Notebook JSON and 201 Created response |
| [02-get-all.png](02-get-all.png) | GET /products with 200 OK and complete Notebook and Pen records |
| [03-get-by-id.png](03-get-by-id.png) | GET using the real Notebook UUID with 200 OK |
| [04-update.png](04-update.png) | PATCH body and 200 OK response showing price 135.75 and quantity 12 |
| [05-confirm-update.png](05-confirm-update.png) | Separate GET confirms updated values with 200 OK |
| [06-delete.png](06-delete.png) | DELETE and 200 OK success message with the deleted UUID |
| [07-confirm-delete.png](07-confirm-delete.png) | GET all with 200 OK and only Pen remaining |

Captured Notebook UUID: `9615cfaa-fbb6-4002-9665-652ec79726c3` (now deleted). Second saved product UUID: `e2cde96c-d6b5-4ca0-a99b-283484ffaa03` (Pen, price 15, quantity 50).

The Postman Lightweight API Client blocks collection-file import without sign-in. The initial request was imported as cURL and the remaining requests entered through the editor. The collection in `../postman/Lab-Task-1.postman_collection.json` contains the same endpoint sequence and update values and uses port 3001. To reproduce in a signed-in Postman workspace, import it and run the Products folder in order, including the second-product setup request.

The window-capture tool supplied JPEG data. It was exported to PNG without editing the captured interface or responses. Old port-3000 entries visible in Postman's history belong to an earlier session; the active request URL and every captured response here belong to port 3001 and the new student's database.
