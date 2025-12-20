# Command Line Arguments in Node.js

In Node.js, command line arguments are accessed using the built-in global object process.argv. This is an array that contains the arguments passed when the Node.js process was launched.

## Accessing Arguments with process.argv

The process.argv array always contains at least two elements, even if no extra arguments are passed to the script:

- process.argv[0]: The file system path to the node executable that is running the process.
- process.argv[1]: The path to the JavaScript file being executed.
- process.argv[2] and subsequent elements: The actual command-line arguments provided by the user.

```
D:\Learning\nodejs\Task 1 - Argument Printer>node echo.js hello what you are doing
[
  'C:\\Program Files\\nodejs\\node.exe',
  'D:\\Learning\\nodejs\\Task 1 - Argument Printer\\echo.js',
  'hello',
  'what',
  'you',
  'are',
  'doing'
]
```
