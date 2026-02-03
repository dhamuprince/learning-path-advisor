clone the project or download the zip file

go to the root folder inside backend foloder directory in the terminal or VS code then

npm install for node_modules folder

run the project use the below command

npm run dev

Example API Calls

Get All Resources
URL Endpoint: http://localhost:3000/api/resources
HTTP Method : GET

Combined search + filter

URL Endpoint : http://localhost:3000/api/resources?q=node
URL Endpoint : http://localhost:3000/api/resources?resourceType=Video
URL Endpoint : http://localhost:3000/api/resources?difficulty=Beginner&tag=typescript
URL EndPoint : http://localhost:3000/api/resources?q=api&resourceType=Course&difficulty=Advanced

HTTP Method : GET

Create Resources
URL Endpoint: http://localhost:3000/api/resources
HTTP Method : POST

req body
{
  "title": "Express.js Crash Course",
  "slug": "express-crash-course",
  "description": "Learn Express fundamentals",
  "resourceType": "Video",
  "difficulty": "Beginner",
  "tags": ["node", "express"],
  "estimatedMinutes": 30
}

Get Resource By Id
URL EndPoint : http://localhost:3000/api/resources/c76ca963-de5f-495e-ad18-d63cb309da17
HTTP Method : GET

Update Resource By Id Partially or Fully
URL EndPoint : http://localhost:3000/api/resources/c76ca963-de5f-495e-ad18-d63cb309da17
HTTP Method : PUT

request body

{
  "difficulty": "Advanced",
  "estimatedMinutes": 90
}

Delete Resource By Id
URL EndPoint : http://localhost:3000/api/resources/c76ca963-de5f-495e-ad18-d63cb309da17
HTTP Method : DELETE


AI Recommendation API

This is a mocked AI endpoint.
The goal text is tokenized into keywords and matched against resource titles,
descriptions, and tags. Resources are scored based on keyword matches, with
a bonus for beginner-level content when the goal indicates starting or basics.


URL EndPoint : http://localhost:3000/api/ai/recommend-path
HTTP Method: POST