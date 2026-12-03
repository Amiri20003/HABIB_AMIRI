
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason
} from '@whiskeysockets/baileys'

import pino from 'pino'
import { Boom } from '@hapi/boom'

async function startHABIB() {
  const { state, saveCreds } =
    await useMultiFileAuthState('./session')

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: 'silent' }),
    browser: ['HABIB_AMIRI', 'Chrome', '1.0.0']
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update

    if (connection === 'open') {
      console.log('👑 HABIB_AMIRI CONNECTED!')
    }

    if (connection === 'close') {
      const code =
        new Boom(lastDisconnect?.error)?.output?.statusCode

      if (code !== DisconnectReason.loggedOut) {
        startHABIB()
      } else {
        console.log('WhatsApp logged out!')
      }
    }
  })

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0]

    if (!msg.message || msg.key.fromMe) return

    const from = msg.key.remoteJid

    const text =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      ''

    if (text.toLowerCase() === '.ping') {
      await sock.sendMessage(from, {
        text: '🏓 HABIB_AMIRI ONLINE! 👑'
      })
    }

    if (text.toLowerCase() === '.menu') {
      await sock.sendMessage(from, {
        text: `╭━━━〔 👑 HABIB_AMIRI 〕━━━╮
┃
┃ 🤖 BOT: HABIB_AMIRI
┃ 👑 OWNER: HABIB AMIRI
┃
┃ 📌 .ping
┃ 📌 .menu
┃
╰━━━━━━━━━━━━━━━━━━╯
        `
      })
    }
  })
}

startHABIB()
