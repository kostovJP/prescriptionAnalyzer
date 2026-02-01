# Puter.js Skills Documentation

## Overview

Puter.js is a JavaScript SDK that enables developers to integrate Puter's AI capabilities and cloud services into their applications. This documentation covers the essential skills and techniques for using Puter.js effectively.

## Installation and Setup

To use Puter.js in your project, install it via npm:

```
npm install @heyputer/puter.js
```

Then import it in your application:

```javascript
import puter from "@heyputer/puter.js";
```

Alternatively, you can include it directly in HTML:

```html
<script src="https://js.puter.com/v2/"></script>
```

## Core AI Capabilities

### AI Chat

The `puter.ai.chat()` function allows you to send prompts to Puter's AI and receive responses.

#### Basic Usage

```javascript
const response = await puter.ai.chat("What can you do?");
```

#### With Image Input

```javascript
// Convert image to base64 string (without data URL prefix)
const base64Data = imageString.split(",")[1]; // Remove data:image/png;base64, prefix
const response = await puter.ai.chat("Describe this image", base64Data);
```

#### Error Handling

```javascript
try {
  const response = await puter.ai.chat(prompt);
  // Process response
} catch (error) {
  console.error("Error:", error);
  // Handle error appropriately
}
```

#### Response Extraction

Responses from `puter.ai.chat()` may come in different formats. Use this helper to extract text content:

```javascript
function extractText(response) {
  if (!response || typeof response !== "object") return "No response received.";
  const maybe = response;
  const content = maybe.message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    const first = content.find((part) => typeof part === "string");
    if (typeof first === "string") return first;
  }
  return JSON.stringify(content ?? response, null, 2);
}
```

## File System Operations

Puter.js provides cloud file system capabilities:

```javascript
// Get demo file path
const filePath = puter.path.join(puter.appDataPath, "demo-file.txt");

// Read/write files
const fileContent = await puter.fs.read(filePath);
await puter.fs.write(filePath, newData);
```

## OS Information

Access platform information and user profile:

```javascript
const userInfo = await puter.os.userInfo();
const versionInfo = await puter.os.version();
```

## Key Implementation Patterns

### 1. Loading State Management

When making AI calls, implement loading states to improve UX:

```javascript
const [isLoading, setIsLoading] = useState(false);

const makeAiCall = async () => {
  setIsLoading(true);
  try {
    const response = await puter.ai.chat(prompt);
    // Process response
  } finally {
    setIsLoading(false);
  }
};
```

### 2. Image Processing Workflow

For image-based AI interactions:

1. Obtain image data (from file input, camera, or canvas)
2. Convert to base64 string format
3. Pass to `puter.ai.chat()` along with your prompt
4. Handle response and potential errors

### 3. Session and History Management

Maintain conversation history if needed:

```javascript
const [history, setHistory] = useState([]);

const addToHistory = (userInput, aiResponse) => {
  setHistory((prev) => [...prev, { user: userInput, ai: aiResponse }]);
};
```

## Best Practices

1. Always handle errors gracefully when making AI calls
2. Implement loading states to indicate processing
3. Validate inputs before sending to AI
4. Extract and format responses appropriately for your UI
5. Respect user privacy when handling sensitive data
6. Use semantic HTML and accessibility attributes
7. Implement responsive design for cross-device compatibility

## Common Use Cases

1. **Text Generation**: Simple prompts to generate text content
2. **Image Analysis**: Upload images and get AI descriptions
3. **Content Summarization**: Provide documents and get summaries
4. **Q&A Systems**: Interactive question-and-answer interfaces
5. **Data Processing**: Analyze structured/unstructured data

## Troubleshooting

- If AI calls fail, verify internet connectivity and API availability
- For image processing, ensure images are properly converted to base64
- Check browser console for specific error messages
- Verify that the Puter.js library is properly loaded before use

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Image Description App</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css">
    <style>
        body {
            padding: 20px;
        }

        #camera {
            margin-bottom: 10px;
        }

        #output {
            margin-top: 20px;
        }

        .spinner {
            border: 4px solid rgba(0, 0, 0, 0.1);
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border-left-color: #09f;
            animation: spin 1s ease infinite;
            margin: 0 auto;
        }

        @keyframes spin {
            0% {
                transform: rotate(0deg);
            }
            100% {
                transform: rotate(360deg);
            }
        }
    </style>
    <script src="https://js.puter.com/v2/"></script>

</head>

<body>
    <div class="container">
        <h2 class="text-center">Image Description App</h2>
        <div class="row justify-content-center my-4">
            <video id="camera" width="320" height="240" autoplay></video>
        </div>
        <div class="text-center">
            <button id="submit" class="btn btn-primary" disabled>Describe Photo Using AI</button>
            <canvas id="canvas" width="320" height="240" style="display: none;"></canvas>
        </div>
        <div id="output" class="mt-3"></div>
    </div>

    <script>
        const video = document.getElementById('camera');
        const canvas = document.getElementById('canvas');
        const context = canvas.getContext('2d');
        const submitButton = document.getElementById('submit');
        const outputDiv = document.getElementById('output');

        // Function to show the spinner
        function showSpinner() {
            const spinner = document.createElement('div');
            spinner.classList.add('spinner');
            outputDiv.innerHTML = '';
            outputDiv.appendChild(spinner);
        }

        // Function to hide the spinner
        function hideSpinner() {
            outputDiv.innerHTML = '';
        }

        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                submitButton.disabled = false;
                video.srcObject = stream;
            });

        submitButton.onclick = function () {
            showSpinner();
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/png');
            // Disable submit button
            submitButton.disabled = true;
            // Send imageData to puter.ai.chat for analysis
            puter.ai.chat("Describe this image", imageData)
                .then(response => {
                    hideSpinner();
                    submitButton.disabled = false;
                    outputDiv.innerText = 'Image Description: ' + response;
                })
                .catch(error => {
                    hideSpinner();
                    submitButton.disabled = false;
                    console.error('Error:', error);
                    outputDiv.innerText = 'Error in getting description';
                });
        };
    </script>

</body>

</html>
