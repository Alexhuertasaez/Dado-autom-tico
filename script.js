const cube = document.getElementById('cube');
const rollBtn = document.getElementById('rollBtn');


const faceRotations = {
    1: [0, 0],      
    2: [0, -180],   
    3: [0, -90],    
    4: [0, 90],     
    5: [-90, 0],    
    6: [90, 0]      
};

let isRolling = false;

rollBtn.addEventListener('click', () => {
    if (isRolling) return; 
    isRolling = true;

    
    const result = Math.floor(Math.random() * 6) + 1;

    
    
    const [baseX, baseY] = faceRotations[result];
    
    
    const extraSpinsX = (Math.floor(Math.random() * 4) + 2) * 360;
    const extraSpinsY = (Math.floor(Math.random() * 4) + 2) * 360;

    const totalX = baseX + extraSpinsX;
    const totalY = baseY + extraSpinsY;

    
    cube.style.transform = `translateZ(-100px) rotateX(${totalX}deg) rotateY(${totalY}deg)`;

    
    setTimeout(() => {
    
        alert(`¡Ha salido el número ${result}!`);
        isRolling = false;
    }, 1550); 
});