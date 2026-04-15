# Node.js CheckpointA beginner-friendly Node.js project that demonstrates core backend fundamentals through simple practical tasks. This checkpoint covers basic Node.js scripting, creating an HTTP server, working with the file system, generating random passwords with an external package, and sending emails using Nodemailer.## Project ObjectivesThis project is designed to help learners understand how to:- run JavaScript with Node.js- print output to the console- create a basic HTTP server- write data to a file- read data from a file- install and use third-party npm packages- generate random passwords- send emails using Nodemailer## Tasks Completed### 1. Hello WorldCreated a file named `hello-world.js` that prints:```bashHELLO WORLD
2. Basic HTTP Server
Created a server that runs on port 3000 and responds with:
<h1>Hello Node!!!!</h1>
when visiting:
http://localhost:3000
3. File System Operations
Used Node's built-in file system module to:


create a file named welcome.txt containing Hello Node


read data from hello.txt and display it in the console


4. Password Generator
Installed and used the generate-password package to generate and print a random password.
5. Email Sender
Installed and used nodemailer to send a test email.
Technologies Used


Node.js


npm


HTTP module


File System (fs) module


generate-password


Nodemailer


Project Structure
node-checkpoint/│├── hello-world.js├── server.js├── create-file.js├── read-file.js├── welcome.txt├── hello.txt├── password-generator.js├── email-sender.js├── package.json├── package-lock.json└── .gitignore
Installation
1. Clone the repository
git clone <your-repository-link>cd node-checkpoint
2. Install dependencies
npm install
Or install the required packages manually:
npm install generate-password nodemailer
How to Run Each Task
Run Hello World
node hello-world.js
Run the HTTP Server
node server.js
Then open your browser and visit:
http://localhost:3000
Create welcome.txt
node create-file.js
Read from hello.txt
node read-file.js
Generate a Random Password
node password-generator.js
Send an Email
node email-sender.js
Email Configuration
For security reasons, personal email credentials should not be hardcoded in the source code.
This project uses environment variables for email configuration:


SMTP_USER


SMTP_PASS


PowerShell
$env:SMTP_USER="yourgmail@gmail.com"$env:SMTP_PASS="your-16-character-app-password"node email-sender.js
Git Bash
export SMTP_USER="yourgmail@gmail.com"export SMTP_PASS="your-16-character-app-password"node email-sender.js
Important Security Note
Before uploading this project to GitHub:


remove your real email address


remove your password or app password


do not expose personal credentials in any file


add sensitive files to .gitignore where necessary


Example .gitignore:
node_modules/.env
Screenshots
As required in the checkpoint, screenshots should be taken for:


running hello-world.js


browser output from server.js


creation of welcome.txt


reading from hello.txt


generated password output


successful email sending output


Learning Outcome
By completing this checkpoint, I gained practical experience with:


setting up a Node.js environment


running JavaScript files with Node


creating a local web server


handling file input and output


installing and using npm packages


sending emails programmatically


following safe practices when handling credentials


Author
Folarin Ezekiel Oluwatobi
License
This project is for educational purposes.