function byttSide(nummer) {
    const alleSider = document.querySelectorAll('.innhold');
    alleSider.forEach(side => {
        side.style.display = 'none';
    });

    const valgtSide = document.getElementById(`side_${nummer}`);
    if (valgtSide) {
        valgtSide.style.display = 'block';
    }
}



 
  
