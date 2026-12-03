
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason
} from '@whiskeysockets/baileys'

import pino from 'pino'
import { Boom } from '@hapi/boom'

async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState('./session')

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    browser: ['HABIB-MD', 'Chrome', '1.0.0']
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect } = update

    if (connection === 'open') {
      console.log('HABIB-MD Connected Successfully!')
    }

    if (connection === 'close') {
      const code = new Boom(lastDisconnect?.error)?.output?.statusCode

      if (code !== DisconnectReason.loggedOut) {
        startBot()
      } else {
        console.log('Please reconnect your WhatsApp')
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
        text: '🏓 HABIB-MD is Online!'
      })
    }

    if (text.toLowerCase() === '.menu') {
      await sock.sendMessage(from, {
        text: `╭───〔 HABIB-MD 〕───╮
│
│ 👑 Owner: HABIB
│ 🤖 Bot: HABIB-MD
│
│ 📌 .ping
│ 📌 .menu
│
╰──────────────────╯`
      })
    }
  })
}

startBot()
