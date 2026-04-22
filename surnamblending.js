function blendSurname() {
    const outputArea = document.getElementById('output');
    const surname = document.getElementById('surname').value;
    const font = document.getElementById('font').value;
    
    // Customization values
    const color = document.getElementById('colorSelect').value;
    const fontSize = document.getElementById('fontSizeInput').value || 16;

    // 1. Clear previous output
    outputArea.innerHTML = '';

    // 2. Identify positioning mode
    let mode = 'seq';
    if (document.getElementById('random').checked) mode = 'rand';
    if (document.getElementById('reverse').checked) mode = 'rev';

    // 3. Process characters
    let chars = surname.split('');
    if (mode === 'rev') {
        chars.reverse();
    }

    chars.forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        
        // Apply Styles
        span.style.position = 'absolute';
        span.style.fontFamily = font;
        span.style.color = color;
        span.style.fontSize = fontSize + 'px';

        // Calculate Coordinates (based on your lab requirements)
        let x, y;
        if (mode === 'seq' || mode === 'rev') {
            x = (index + 1) * 15;
            y = (index + 1) * 15;
        } else {
            x = Math.floor(Math.random() * 301);
            y = Math.floor(Math.random() * 101);
        }

        span.style.left = x + 'px';
        span.style.top = y + 'px';

        outputArea.appendChild(span);
    });
}