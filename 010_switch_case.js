let diaSemanana = 'sexta';
switch (diaSemanana) {
    case 'segunda':  // if (diaSemanana == 'segunda')
        console.log('hoje tem senai');
        break;
    case 'terca':   // else if (diaSemanana == 'terca')
        console.log('hoje tem senai');
        break;
    case 'quarta':
    case 'quinta':
    case 'sexta':
        console.log('hoje tem aula do sesi');
        break;
    default:       // else
        console.log('hoje nao tem aula');
        break;
}
