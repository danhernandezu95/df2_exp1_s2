document.getElementById('registroForm').addEventListener('submit',function(e)
{
    e.preventDefault();
    let n=nombre.value.trim(),u=usuario.value.trim(),c=correo.value.
    trim(),p=password.value,p2=password2.value,
    f=fecha.value;if(!n||!u||!c||!p||!p2||!f)
        return m('Todos los campos excepto dirección son obligatorios','danger');

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c))
        return m('Correo inválido','danger');

    if(p!==p2)return m('Contraseñas distintas','danger');

    if(p.length<6||p.length>18)
        return m('Contraseña 6-18 caracteres','danger');

    if(!/[A-Z]/.test(p)||!/[0-9]/.test(p))
        return m('Debe contener mayúscula y número','danger');

    let edad=new Date().getFullYear()-new Date(f).getFullYear();

    if(edad<13)return m('Debe tener al menos 13 años','danger');
    
    document.body.style.background='#d4edda';m('Registro exitoso','success');
});
function m(t,s)
{
    mensaje.innerHTML=`<div class="alert alert-${s}">${t}</div>`;
}