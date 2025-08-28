const emailtemplate = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TrustVault Notification</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
    <style>
      body {
        background-color: #f4f7f6;
        font-family: 'Poppins', sans-serif;
        margin: 0;
        padding: 2rem;
      }
      .page {
        background: #ffffff;
        max-width: 600px;
        margin: auto;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        overflow: hidden;
      }
      .heading {
        background: #007bff;
        color: white;
        padding: 20px;
        text-align: center;
      }
      .heading .a {
        font-size: 24px;
        font-weight: 600;
        margin: 0;
      }
      .content {
        padding: 30px;
        color: #333333;
        line-height: 1.6;
        text-align: center;
      }
      .logo2 {
        text-align: center;
        padding: 20px;
      }
      .loginbutton {
        display: inline-block;
        font-size: 16px;
        font-weight: 600;
        color: white !important;
        background: #007bff;
        padding: 12px 24px;
        border-radius: 5px;
        text-decoration: none;
        margin-top: 20px;
        transition: background-color 0.3s;
      }
      .loginbutton:hover {
        background-color: #0056b3;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="heading">
        <div class="a">TrustVault</div>
      </div>
      <div class="content">
        <h2>Action Required</h2>
        <p>Hey User, please log in to your TrustVault account for status verification.</p>
      </div>
      <div class="logo2">
        <img
          src="http://drive.google.com/uc?export=view&id=1JfcJDk0GxJ_5XX984OWq_hnnkBypHQhP"
          height="180"
          alt="Illustration"
        />
      </div>
      <div style="text-align: center; padding-bottom: 30px;">
        <a href="{{url}}" class="loginbutton">LOGIN</a>
      </div>
    </div>
  </body>
</html>
`;

const emailtemplate2 = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TrustVault Alert</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      body {
        background-color: #f4f7f6;
        font-family: 'Poppins', sans-serif;
        margin: 0;
        padding: 2rem;
      }
      .page {
        background: #ffffff;
        max-width: 600px;
        margin: auto;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        overflow: hidden;
      }
      .heading {
        background: #dc3545;
        color: white;
        padding: 20px;
        text-align: center;
      }
      .heading .a {
        font-size: 24px;
        font-weight: 600;
        margin: 0;
      }
      .content {
        padding: 30px;
        color: #333333;
        line-height: 1.6;
        text-align: center;
      }
      .alert-text {
        color: #dc3545;
        font-weight: 700;
      }
      .logo2 {
        text-align: center;
        padding: 20px;
      }
      .loginbutton {
        display: inline-block;
        font-size: 16px;
        font-weight: 600;
        color: white !important;
        background: #007bff;
        padding: 12px 24px;
        border-radius: 5px;
        text-decoration: none;
        margin-top: 20px;
        transition: background-color 0.3s;
      }
      .loginbutton:hover {
        background-color: #0056b3;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="heading">
        <div class="a">TrustVault</div>
      </div>
      <div class="content">
        <h2 class="alert-text">Urgent Alert!</h2>
        <p>Please log in to your TrustVault account immediately.</p>
        <p class="alert-text">Failure to do so will result in your TrustVault data being sent to your nominees.</p>
        <p>This is for status verification.</p>
      </div>
      <div class="logo2">
        <img
          src="http://drive.google.com/uc?export=view&id=1JfcJDk0GxJ_5XX984OWq_hnnkBypHQhP"
          height="150"
          alt="Illustration"
        />
      </div>
      <div style="text-align: center; padding-bottom: 30px;">
        <a href="{{url}}" class="loginbutton">LOGIN</a>
      </div>
    </div>
  </body>
</html>
`;

const emailtemplate3 = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nominee Notification</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
    <style>
      body {
        background-color: #f4f7f6;
        font-family: 'Poppins', sans-serif;
        margin: 0;
        padding: 2rem;
      }
      .page {
        background: #ffffff;
        max-width: 600px;
        margin: auto;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        overflow: hidden;
      }
      .heading {
        background: #28a745;
        color: white;
        padding: 20px;
        text-align: center;
      }
      .heading .a {
        font-size: 24px;
        font-weight: 600;
        margin: 0;
      }
      .content {
        padding: 30px;
        color: #333333;
        line-height: 1.6;
        text-align: center;
      }
      .logo2 {
        text-align: center;
        padding: 20px;
      }
      .loginbutton {
        display: inline-block;
        font-size: 16px;
        font-weight: 600;
        color: white !important;
        background: #28a745;
        padding: 12px 24px;
        border-radius: 5px;
        text-decoration: none;
        margin-top: 20px;
        transition: background-color 0.3s;
      }
      .loginbutton:hover {
        background-color: #218838;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="heading">
        <div class="a">TrustVault</div>
      </div>
      <div class="content">
        <h2>You are a Nominee</h2>
        <p>Hey! {{username}} has nominated you to receive a vault on our website.</p>
        <p>Click the button below to verify your identity and access the data.</p>
      </div>
      <div class="logo2">
        <img
          src="http://drive.google.com/uc?export=view&id=1JfcJDk0GxJ_5XX984OWq_hnnkBypHQhP"
          height="150"
          alt="Illustration"
        />
      </div>
      <div style="text-align: center; padding-bottom: 30px;">
        <a href="{{url}}" class="loginbutton">OPEN VAULT</a>
      </div>
    </div>
  </body>
</html>
`;

const emailtemplate4 = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Your One-Time Password</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      body {
        background-color: #f4f7f6;
        font-family: 'Poppins', sans-serif;
        margin: 0;
        padding: 2rem;
      }
      .page {
        background: #ffffff;
        max-width: 600px;
        margin: auto;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        overflow: hidden;
      }
      .heading {
        background: #17a2b8;
        color: white;
        padding: 20px;
        text-align: center;
      }
      .heading .a {
        font-size: 24px;
        font-weight: 600;
        margin: 0;
      }
      .content {
        padding: 30px;
        color: #333333;
        line-height: 1.6;
        text-align: center;
      }
      .otp-container {
        background-color: #e9ecef;
        border-radius: 5px;
        padding: 15px;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: 5px;
        text-align: center;
        margin: 20px auto;
        max-width: 200px;
      }
      .warning-text {
        color: #dc3545;
        font-weight: 600;
      }
      .logo2 {
        text-align: center;
        padding: 20px;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="heading">
        <div class="a">TrustVault</div>
      </div>
      <div class="content">
        <h2>Your One-Time Password (OTP)</h2>
        <p>Here is the OTP you requested. Please use it to complete your action.</p>
        <div class="otp-container">
          {{otp}}
        </div>
        <p class="warning-text">Do not share this OTP with anyone.</p>
        <p>If you did not request this, please let us know immediately.</p>
      </div>
       <div class="logo2">
        <img
          src="http://drive.google.com/uc?export=view&id=1JfcJDk0GxJ_5XX984OWq_hnnkBypHQhP"
          height="120"
          alt="Illustration"
        />
      </div>
    </div>
  </body>
</html>
`;
module.exports = {
  emailtemplate,
  emailtemplate2,
  emailtemplate3,
  emailtemplate4,
};
