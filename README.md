# DOM Manipulation Lab

## Project Description

This project is a comprehensive lab exercise designed to provide strong, practical, and in-depth knowledge of the Document Object Model (DOM). It demonstrates how JavaScript interacts with HTML, how the DOM is structured, and how real-world web applications dynamically update content, styles, and behavior.

## Features Implemented

### Task 1: Understanding DOM Structure and Selection
- ✅ Created HTML page with heading, paragraph, button, and unordered list
- ✅ Demonstrated element selection using:
  - `getElementById()` - Single element selection
  - `getElementsByClassName()` - Live HTMLCollection
  - `getElementsByTagName()` - Live HTMLCollection
  - `querySelector()` - Single element selection
  - `querySelectorAll()` - Static NodeList
- ✅ Logged all selected elements to console
- ✅ Demonstrated difference between live and static collections

**Learning Outcome:** Understanding the difference between single and multiple element selection, live vs static collections, and how the DOM tree maps HTML elements.

### Task 2: DOM Content Manipulation
- ✅ Changed heading text using `innerText`, `innerHTML`, and `textContent`
- ✅ Added buttons to update and append paragraph text
- ✅ Dynamically displayed paragraph text length
- ✅ Demonstrated safe vs unsafe content insertion

**Learning Outcome:** Understanding the differences between `innerText`, `innerHTML`, and `textContent`, and when to use each method safely.

### Task 3: DOM Styling and Class Manipulation
- ✅ Added buttons to change text color, background color, and font size
- ✅ Used `style` property for inline styling
- ✅ Used `classList.add()`, `classList.remove()`, and `classList.toggle()`
- ✅ Applied CSS transitions for smooth effects

**Learning Outcome:** Understanding inline styles vs CSS classes, and maintaining clean, maintainable DOM styling practices.

### Task 4: Event Handling and Event Object
- ✅ Implemented events using both `onclick` and `addEventListener`
- ✅ Handled multiple event types:
  - Click events
  - Double-click events
  - Mouseover events
  - Keydown events
- ✅ Displayed event details (type, target element, key pressed)
- ✅ Demonstrated event object usage

**Learning Outcome:** Understanding event-driven programming, the importance of `addEventListener`, and how to use the event object effectively.

### Task 5: Dynamic Element Creation and Removal
- ✅ Created input field and button to add items to a list
- ✅ Used `createElement()` to create new elements
- ✅ Used `appendChild()` to add elements to DOM
- ✅ Used both `removeChild()` and `remove()` methods
- ✅ Added delete buttons for each list item

**Learning Outcome:** Understanding dynamic DOM updates and being aware of memory and performance considerations.

### Task 6: DOM Traversing
- ✅ Demonstrated parent-child-sibling relationships:
  - `parentElement`
  - `children`
  - `firstElementChild`
  - `lastElementChild`
  - `nextElementSibling`
  - `previousElementSibling`
- ✅ Logged all traversing results clearly in console and displayed on page

**Learning Outcome:** Understanding how to navigate the DOM tree efficiently using parent-child-sibling relationships.

### Task 7: Form Handling and Validation
- ✅ Created form with Name, Email, and Password fields
- ✅ Implemented validation for:
  - Empty fields
  - Email format (using regex)
  - Password length (minimum 6 characters)
- ✅ Showed validation messages dynamically using DOM
- ✅ Real-time validation on blur and input events

**Learning Outcome:** Understanding practical DOM usage for client-side form validation and user feedback.

### Task 8: Mini DOM Project - ToDo List Application
- ✅ Complete ToDo List application with:
  - Add new tasks
  - Mark tasks as complete/incomplete
  - Delete individual tasks
  - Filter tasks (All, Pending, Completed)
  - Clear all completed tasks
  - Task statistics (Total, Completed, Pending)
  - Local storage persistence
- ✅ Dynamic DOM updates
- ✅ Comprehensive event handling
- ✅ Class manipulation for styling
- ✅ Clean, responsive UI

**Learning Outcome:** Combining all DOM concepts into a working, real-world application.

## Project Structure

```
DOM-Lab/
│
├── index.html      # Main HTML file with all task sections
├── style.css       # Comprehensive styling with transitions
├── script.js       # Complete JavaScript implementation
└── README.md       # This documentation file
```

## Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling, transitions, and responsive design
- **JavaScript (ES6+)** - DOM manipulation and event handling
- **Local Storage API** - Data persistence for ToDo list

## How to Use

1. **Clone or download** this repository
2. **Open** `index.html` in a modern web browser
3. **Open browser console** (F12) to see detailed logging for each task
4. **Interact** with each section to see DOM manipulation in action

## Key Concepts Demonstrated

### DOM Selection Methods
- Single element: `getElementById()`, `querySelector()`
- Multiple elements: `getElementsByClassName()`, `getElementsByTagName()`, `querySelectorAll()`
- Live vs Static collections

### Content Manipulation
- `innerText` - Plain text, respects styling
- `innerHTML` - HTML content (use with caution)
- `textContent` - Plain text, ignores styling

### Styling Approaches
- Inline styles via `style` property
- CSS classes via `classList` methods
- CSS transitions for smooth animations

### Event Handling
- Inline event handlers (`onclick`)
- Event listeners (`addEventListener`)
- Event object properties
- Event delegation concepts

### Dynamic DOM Updates
- Creating elements: `createElement()`
- Adding elements: `appendChild()`, `insertBefore()`
- Removing elements: `removeChild()`, `remove()`

### DOM Traversal
- Parent: `parentElement`, `parentNode`
- Children: `children`, `childNodes`, `firstElementChild`, `lastElementChild`
- Siblings: `nextElementSibling`, `previousElementSibling`

### Form Validation
- Real-time validation
- Error message display
- Visual feedback (error classes)
- Regex pattern matching

## Browser Compatibility

This project works with all modern browsers that support:
- ES6+ JavaScript features
- CSS3 transitions
- Local Storage API

Tested on:
- Chrome (latest)
- Firefox (latest)
- Edge (latest)
- Safari (latest)

## Learning Summary

After completing this lab, students will:

1. ✅ **Understand DOM Structure**: How HTML elements are represented in the DOM tree
2. ✅ **Master Element Selection**: Know when to use different selection methods
3. ✅ **Manipulate Content**: Safely update text and HTML content
4. ✅ **Control Styling**: Apply styles dynamically using inline styles and classes
5. ✅ **Handle Events**: Implement event-driven programming patterns
6. ✅ **Create Dynamic Content**: Add and remove elements programmatically
7. ✅ **Navigate DOM Tree**: Traverse parent-child-sibling relationships
8. ✅ **Validate Forms**: Implement client-side validation with user feedback
9. ✅ **Build Real Applications**: Combine all concepts into working features

## Code Quality

- ✅ Properly formatted and indented code
- ✅ Comprehensive comments explaining concepts
- ✅ Consistent naming conventions
- ✅ Modular function structure
- ✅ Error handling where appropriate
- ✅ Console logging for debugging and learning

## Future Enhancements

Potential improvements for advanced learners:
- Add drag-and-drop functionality to ToDo list
- Implement undo/redo functionality
- Add task priorities and due dates
- Create more complex form validation rules
- Add animations using CSS keyframes
- Implement virtual scrolling for large lists

## Screenshots

*Note: Screenshots can be added here showing the application in action*

## Author

Created as part of a comprehensive DOM manipulation lab exercise.

## License

This project is created for educational purposes.

---

**Happy Learning! 🚀**

