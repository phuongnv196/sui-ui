import React from 'react';
import { Code } from '../../components/Code/Code';

export function CodeExamples() {  const jsExample = `// JavaScript examplefunction fibonacci(n) {  if (n <= 1) return n;  return fibonacci(n - 1) + fibonacci(n - 2);}const result = fibonacci(10);console.log(\`Fibonacci(10) = \${result}\`);`;  const tsExample = `// TypeScript exampleinterface Person {  name: string;  age: number;}class Employee implements Person {  constructor(    public name: string,    public age: number,    private salary: number  ) {}  getSalary(): number {    return this.salary;  }}`;  const pythonExample = `# Python exampledef quick_sort(arr):    if len(arr) <= 1:        return arr    pivot = arr[len(arr) // 2]    left = [x for x in arr if x < pivot]    middle = [x for x in arr if x == pivot]    right = [x for x in arr if x > pivot]    return quick_sort(left) + middle + quick_sort(right)numbers = [64, 34, 25, 12, 22, 11, 90]sorted_numbers = quick_sort(numbers)print(f"Sorted array: {sorted_numbers}")`;  const csharpExample = `// C# examplepublic class Calculator{    private readonly int _precision;    public Calculator(int precision)    {        _precision = precision;    }    public decimal Add(decimal a, decimal b)    {        return Math.Round(a + b, _precision);    }    public decimal Subtract(decimal a, decimal b)    {        return Math.Round(a - b, _precision);    }}`;  const cssExample = `.button {  display: inline-flex;  align-items: center;  justify-content: center;  padding: 0.5rem 1rem;  border: 1px solid #ccc;  border-radius: 4px;  background-color: #fff;  color: #333;  transition: all 0.2s ease;}.button:hover {  background-color: #f5f5f5;  border-color: #999;}@media (max-width: 768px) {  .button {    width: 100%;  }}`;  const htmlExample = `<!DOCTYPE html><html lang="en"><head>  <meta charset="UTF-8">  <meta name="viewport" content="width=device-width, initial-scale=1.0">  <title>Code Example</title>  <link rel="stylesheet" href="styles.css"></head><body>  <main class="container">    <h1>Hello, World!</h1>    <div class="content">      <p>This is a sample HTML document.</p>      <button class="button">Click me</button>    </div>  </main>  <script src="app.js"></script></body></html>`;  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '20px' }}>
      <h1>Code Component Examples</h1>
      
      <section>
        <h2>JavaScript</h2>
        <p>With syntax highlighting and line numbers:</p>
        <Code language="javascript" block format showLineNumbers>
          {jsExample}
        </Code>
        
        <p>Without line numbers:</p>
        <Code language="javascript" block format>
          {jsExample}
        </Code>
      </section>

      <section>
        <h2>TypeScript</h2>
        <p>TypeScript code with interfaces and classes:</p>
        <Code language="typescript" block format showLineNumbers>
          {tsExample}
        </Code>
      </section>

      <section>
        <h2>Python</h2>
        <p>Python example showing algorithm implementation:</p>
        <Code language="python" block format showLineNumbers>
          {pythonExample}
        </Code>
      </section>

      <section>
        <h2>C#</h2>
        <p>C# class demonstrating OOP principles:</p>
        <Code language="csharp" block format showLineNumbers>
          {csharpExample}
        </Code>
      </section>

      <section>
        <h2>CSS</h2>
        <p>CSS with media queries and transitions:</p>
        <Code language="css" block format showLineNumbers>
          {cssExample}
        </Code>
      </section>

      <section>
        <h2>HTML</h2>
        <p>Semantic HTML structure:</p>
        <Code language="html" block format showLineNumbers>
          {htmlExample}
        </Code>
      </section>

      <section>
        <h2>Feature Examples</h2>
        <h3>1. Inline Code Usage</h3>
        <p>
          You can use the <Code>Code</Code> component inline for variables like{' '}
          <Code language="javascript">const x = 42</Code> or method calls like{' '}
          <Code language="python">print("Hello!")</Code>.
        </p>

        <h3>2. Different Languages in One Block</h3>
        <p>
          Mix languages in your explanations:{' '}
          Use <Code language="javascript">useState()</Code> in React,{' '}
          style with <Code language="css">display: flex</Code>,{' '}
          or handle data with <Code language="python">pandas.DataFrame()</Code>
        </p>

        <h3>3. Code Without Formatting</h3>
        <p>Unformatted code (note the difference):</p>
        <Code language="javascript" block showLineNumbers>
{`function example(x) {
    return x.map(item =>
  item * 2
    ).filter(num => num > 10)
}`}
        </Code>
        
        <p>Same code with formatting:</p>
        <Code language="javascript" block format showLineNumbers>
{`function example(x) {
    return x.map(item =>
  item * 2
    ).filter(num => num > 10)
}`}
        </Code>
      </section>
    </div>
  );}