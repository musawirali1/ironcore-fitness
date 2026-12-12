# IronCore Fitness

A six-page website for a fictional premium gym in Gulberg III, Lahore. Built as a portfolio demo.

> The business, trainers, testimonials and figures are invented. Photos are stock images from Unsplash and do not show real IronCore staff.

## Features
- Six pages: Home, About, Programs, Trainers, Membership, Contact
- Mobile-first responsive layout with a mobile menu
- Membership plan selection that carries into the enquiry form
- "Join Now" and "Book a Session" links that pre-fill the enquiry form
- Enquiry form that opens WhatsApp; message form that opens the visitor's email app
- Form validation with clear error messages
- Click-to-call, email and WhatsApp links, and a Google Maps embed
- Page titles, meta descriptions, alt text and labelled form fields

## Technologies
HTML5, CSS3 and vanilla JavaScript. No frameworks or build step.
Google Fonts (Montserrat, Inter) and Unsplash images load from the internet.

## Folder structure
```
ironcore-fitness/
├── index.html
├── about.html
├── services.html
├── trainers.html
├── membership.html
├── contact.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/        (logo.svg, favicon.svg)
└── README.md
```

## Before using it for a real gym
Use "Find and Replace in Files" (Ctrl+Shift+H in VS Code):

| Find | Replace with |
|---|---|
| `923000000000` | WhatsApp and call number with country code |
| `+92 300 0000000` | The number as it should be displayed |
| `hello@ironcorefitness.example` | Real email address |

Also update the address, map, prices, trainers, testimonials and photos, and remove the demo notes.

The forms have no server: nothing is stored, and the visitor must press send in WhatsApp or email.
To collect submissions directly, connect a backend or a form service.

## Run locally with VS Code Live Server
1. Install [VS Code](https://code.visualstudio.com/).
2. Open Extensions (Ctrl+Shift+X) and install **Live Server**.
3. Choose File > Open Folder and select `ironcore-fitness`.
4. Right-click `index.html` and choose **Open with Live Server**.

## Upload to cPanel hosting
1. Zip the **contents** of `ironcore-fitness` (the files, not the outer folder).
2. Log in to cPanel and open **File Manager**.
3. Open `public_html` (or your domain's folder).
4. Click **Upload** and choose the zip.
5. Right-click the zip and choose **Extract**.
6. Check that `index.html` and `assets` sit directly inside `public_html`.
7. Turn on SSL (AutoSSL or Let's Encrypt) and open your domain.
