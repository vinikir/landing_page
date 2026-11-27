// Dados de contato: trocar pelos reais (WhatsApp só com dígitos, com DDI 55).
export const contato = {
  whatsapp: '(11) 96564-0477',
  whatsappDigitos: '5511965640477',
  endereco: 'Carapicuíba, São Paulo',
  instagram: 'gempecasonline',
}
contato.whatsappLink = `https://wa.me/${contato.whatsappDigitos}?text=${encodeURIComponent('Olá! Quero um orçamento.')}`
contato.instagramLink = `https://instagram.com/${contato.instagram}`
