// Servidor Seguro Vercel - Ponte para InfinitePay
export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido' });
    }

    const payload = req.body;
    const apiKey = process.env.INFINITEPAY_API_KEY; 

    try {
        const resposta = await fetch('https://api.infinitepay.io/invoices/public/checkout/links', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(payload)
        });

        const dados = await resposta.json();

        if (resposta.ok && dados) {
            // Retorna o link gerado para o seu site redirecionar o cliente
            const linkFinal = dados.url || dados.link; 
            return res.status(200).json({ url: linkFinal });
        } else {
            return res.status(400).json({ error: 'Erro na InfinitePay', detalhes: dados });
        }

    } catch (erro) {
        return res.status(500).json({ error: 'Erro no servidor', detalhes: erro.message });
    }
}