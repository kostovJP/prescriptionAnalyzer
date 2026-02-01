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
