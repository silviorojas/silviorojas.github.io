(function () {
	var form = document.getElementById('contact-form');
	if (!form) return;

	// Picks the texts from <html lang="..."> (English by default).
	var es = document.documentElement.lang.indexOf('es') === 0;
	var t = es ? {
		sending: 'Enviando...',
		ok: '¡Gracias! Tu mensaje fue enviado.',
		error: 'Algo salió mal. Escribime directamente a rojassilvioomar@gmail.com.',
		send: 'Enviar mensaje'
	} : {
		sending: 'Sending...',
		ok: 'Thanks! Your message was sent.',
		error: 'Something went wrong. Please email me directly at rojassilvioomar@gmail.com.',
		send: 'Send Message'
	};

	var status = document.getElementById('form-status');
	var button = form.querySelector('input[type="submit"]');

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		button.disabled = true;
		button.value = t.sending;
		status.textContent = '';
		status.className = '';

		fetch(form.action, {
			method: 'POST',
			body: new FormData(form),
			headers: { 'Accept': 'application/json' }
		}).then(function (res) {
			if (!res.ok) throw new Error('Request failed');
			form.reset();
			status.textContent = t.ok;
			status.className = 'success';
		}).catch(function () {
			status.textContent = t.error;
			status.className = 'error';
		}).finally(function () {
			button.disabled = false;
			button.value = t.send;
		});
	});
})();