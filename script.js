document.addEventListener('DOMContentLoaded', () => {
    
    // Nodos de interfaz
    const btnAccept = document.getElementById('btn-accept');
    const cardsBtn = document.querySelectorAll('.btn-card');
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close-modal');

    let startTime = 0;
    let isFastTrack = false;

    // Lógica para Aceptar Reto
    btnAccept.addEventListener('click', () => {
        btnAccept.style.backgroundColor = 'var(--success)';
        btnAccept.style.borderColor = 'var(--success)';
        btnAccept.style.color = '#fff';
        btnAccept.textContent = 'RETO ACEPTADO';
        
        // Iniciar temporizador para la ruta de ritmos rápidos
        startTime = Date.now();
        
        // Habilitar nivel 1
        const btnL1 = document.querySelector('[data-target="level-1-modal"]');
        if(btnL1) {
            btnL1.removeAttribute('disabled');
            document.getElementById('card-1').classList.add('active-card');
        }
    });

    // Abrir Modales
    cardsBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const modal = document.getElementById(targetId);
            if(modal) {
                modal.classList.add('active');
            }
        });
    });

    // Modal de Ayuda
    const btnHelp = document.getElementById('btn-recursos');
    if(btnHelp) {
        btnHelp.addEventListener('click', () => {
            document.getElementById('modal-recursos').classList.add('active');
        });
    }

    // Cerrar Modales
    function closeModal(modal) {
        modal.classList.remove('active');
        const feedback = modal.querySelector('.feedback');
        if(feedback) feedback.textContent = '';
    }

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if(modal) closeModal(modal);
        });
    });

    // Validaciones de Retos
    function showFeedback(formId, msg, isError = true) {
        const fb = document.querySelector(`#${formId} .feedback`);
        fb.style.color = isError ? 'var(--critical)' : 'var(--success)';
        fb.textContent = msg;
    }

    function unlockNext(currentLevel) {
        const currentCard = document.getElementById(`card-${currentLevel}`);
        const currentBtn = currentCard.querySelector('.btn-card');
        
        // Marcar completado
        currentCard.classList.remove('active-card');
        currentCard.classList.add('completed');
        currentBtn.textContent = 'COMPLETADO';
        currentBtn.style.color = 'var(--success)';
        currentBtn.style.borderColor = 'var(--success)';
        currentBtn.setAttribute('disabled', 'true');

        // Desbloquear siguiente
        const nextLevel = currentLevel + 1;
        const nextCard = document.getElementById(`card-${nextLevel}`);
        if(nextCard) {
            const nextBtn = nextCard.querySelector('.btn-card');
            nextBtn.removeAttribute('disabled');
            nextCard.classList.add('active-card');
        } else {
            // Juego Terminado
            setTimeout(() => {
                alert('¡ENHORABUENA! KERNEL RESTAURADO.\nEl sistema se ha reiniciado correctamente.');
                location.reload();
            }, 500);
        }
    }

    // Reto 1: 192 -> 11000000
    document.getElementById('form-l1').addEventListener('submit', e => {
        e.preventDefault();
        const input = e.target.querySelector('input').value.trim();
        if(input === '11000000') {
            // Comprobar tiempo para la "Personalización de ritmos"
            const timeTaken = (Date.now() - startTime) / 1000;
            
            if(timeTaken < 15) {
                isFastTrack = true;
                // Transformar la Tarjeta 2
                const card2 = document.getElementById('card-2');
                card2.querySelector('h4').innerHTML = 'Nivel 2: Red - <span style="color:var(--warning)">Reto Avanzado</span>';
                card2.querySelector('p').textContent = 'Conversión MAC (Hex a Dec)';
                
                // Transformar el Modal 2
                const modal2 = document.getElementById('level-2-modal');
                modal2.querySelector('h3').innerHTML = '[ CAPA DE RED - <span style="color:var(--warning)">RUTA AVANZADA</span> ]';
                modal2.querySelector('p').textContent = '¡Tu velocidad ha desbloqueado un atajo físico! Convierte este segmento de la MAC (Hexadecimal) a Decimal.';
                modal2.querySelector('.challenge-box').innerHTML = 'Fragmento MAC (Hex): <strong style="color:var(--warning)">2F</strong>';
                modal2.querySelector('input').setAttribute('placeholder', 'Ej: 47');
                modal2.querySelector('input').setAttribute('maxlength', '3');
                // Quitar pattern si lo hubiera para permitir decimales libres, aunque es type="text"
            }

            closeModal(document.getElementById('level-1-modal'));
            unlockNext(1);
        } else {
            showFeedback('form-l1', 'Secuencia binaria incorrecta. Revisa las potencias de 2.');
        }
    });

    // Reto 2: Binario->Hex (10101101 -> AD) OR Hex->Dec (2F -> 47)
    document.getElementById('form-l2').addEventListener('submit', e => {
        e.preventDefault();
        const input = e.target.querySelector('input').value.trim().toUpperCase();
        
        if (isFastTrack) {
            if(input === '47') {
                closeModal(document.getElementById('level-2-modal'));
                unlockNext(2);
            } else {
                showFeedback('form-l2', 'Valor decimal incorrecto. Recuerda que F = 15.');
            }
        } else {
            if(input === 'AD') {
                closeModal(document.getElementById('level-2-modal'));
                unlockNext(2);
            } else {
                showFeedback('form-l2', 'Valor hexadecimal erróneo. (Pista: 1010 = A)');
            }
        }
    });

    // Reto 3: rwx r-x r-x -> 755
    document.getElementById('form-l3').addEventListener('submit', e => {
        e.preventDefault();
        const input = e.target.querySelector('input').value.trim();
        if(input === '755') {
            closeModal(document.getElementById('level-3-modal'));
            unlockNext(3);
        } else {
            showFeedback('form-l3', 'Permisos incorrectos. rwx=7, r-x=5.');
        }
    });

    // Reto 4: 83 -> S
    document.getElementById('form-l4').addEventListener('submit', e => {
        e.preventDefault();
        const input = e.target.querySelector('input').value.trim().toUpperCase();
        if(input === 'S') {
            closeModal(document.getElementById('level-4-modal'));
            unlockNext(4);
        } else {
            showFeedback('form-l4', 'Carácter incorrecto. Consulta la tabla ASCII.');
        }
    });

    // Tabs del Modal de Ayuda
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Reset active states
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.style.display = 'none');
            
            // Set active
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-tab');
            document.getElementById(targetId).style.display = 'block';
        });
    });

});
