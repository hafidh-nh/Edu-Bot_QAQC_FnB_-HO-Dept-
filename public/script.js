const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversation = []; // Tempat simpan Memory chat [cite: 2135]

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = input.value.trim();
    if (!message) return;

    // Tampilkan pesan user di layar
    appendMessage('user', message);
    input.value = '';

    // Simpan ke riwayat
    conversation.push({ role: 'user', text: message });

    // Tampilkan loading [cite: 531, 739]
    const botMsgDiv = document.createElement('div');
    botMsgDiv.className = 'message bot';
    botMsgDiv.textContent = 'Rekan HO, tunggu sebentar ya...';
    chatBox.appendChild(botMsgDiv);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conversation }) // Kirim memory [cite: 331]
        });

        const data = await response.json();
        if (data.result) {
            botMsgDiv.textContent = data.result; // Update loading jadi jawaban asli [cite: 533, 742]
            conversation.push({ role: 'model', text: data.result }); // Simpan jawaban bot ke memory
        }
    } catch (err) {
        botMsgDiv.textContent = 'Aduh, ada kendala teknis nih. Coba lagi ya!';
    }
    chatBox.scrollTop = chatBox.scrollHeight;
});

function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${role}`;
    
    // Logic: Kita bersihkan dulu datanya, baru masukkan ke UI
    // Menghapus SEMUA tanda bintang (*) baik ganda maupun tunggal
    const cleanText = text.replace(/\*/g, ""); 
    
    msgDiv.innerText = cleanText; // innerText otomatis menjaga format baris baru
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}