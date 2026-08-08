// Selecionar elementos do DOM
const surveyForm = document.getElementById('survey-form');
const successMessage = document.getElementById('success-message');

// Adicionar evento de submit ao formulário
surveyForm.addEventListener('submit', (event) => {
  event.preventDefault();

  // Verificar se o formulário é válido
  if (!surveyForm.checkValidity()) {
    surveyForm.reportValidity();
    return;
  }

  // Exibir mensagem de sucesso
  successMessage.hidden = false;
  successMessage.textContent =
    'Obrigado! Seu formulário foi enviado com sucesso. Agradecemos por compartilhar seu feedback.';

  // Limpar formulário e scroll para a mensagem de sucesso
  surveyForm.reset();
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

