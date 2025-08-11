# HTML Notes

- `<!DOCTYPE html>` is used at the top of an HTML file to specify the document type. use html 5 for documetn
- `</html>` is the closing tag for the HTML document.

## Void Elements in HTML

- Void elements do not have any content and do not require a closing tag.
- They are also called self-closing or empty elements.

**Common void elements:**
- `<br>`
- `<img>`
- `<hr>`
- `<input>`
- `<meta>`
- `<link>`

## Types of selectors 
- Universal selectors 
- Type selectors
- ID selectors
- class selectors 
- combination selectors
- psudo selector


**1. Universal Selector**
- Selects all elements.
```css
* {
  margin: 0;
  padding: 0;
}
```

**2. Type Selector**
- Selects all elements of a specific type/tag.
```css
h1 {
  color: blue;
}
```

**3. Class Selector**
- Selects all elements with a specific class.
```css
.myClass {
  background: yellow;
}
```

**4. ID Selector**
- Selects the element with a specific ID.
```css
#myId {
  border: 1px solid black;
}
```

**5. Combinational Selectors**
- Select elements based on their relationship.

  - **Descendant Selector**
    ```css
    div p {
      color: green;
    }
    ```
  - **Child Selector**
    ```css
    ul > li {
      list-style-type: square;
    }
    ```
  - **Adjacent Sibling Selector**
    ```css
    h2 + p {
      margin-top: 0;
    }
    ```
  - **General Sibling Selector**
    ```css
    h2 ~ p {
      color: gray;
    }
    ```

**6. Pseudo Selectors**
- Select elements based on state or position.

  - **Pseudo-class**
    ```css
    a:hover {
      color: red;
    }
    input:focus {
      border-color: blue;
    }
    ```
  - **Pseudo-element**
    ```css
    p::first-line {
      font-weight: bold;
    }
    div::after {
      content: "!";
    }
    ```