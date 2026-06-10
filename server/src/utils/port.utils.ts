// import { exec } from 'child_process'
// import net from 'net'

// /**
//  * Check if a port is available
//  */
// export const isPortAvailable = (port: number): Promise<boolean> => {
//   return new Promise((resolve) => {
//     const server = net.createServer()

//     server.listen(port, () => {
//       server.once('close', () => {
//         resolve(true)
//       })
//       server.close()
//     })

//     server.on('error', () => {
//       resolve(false)
//     })
//   })
// }

// /**
//  * Find an available port starting from the preferred port
//  */
// export const findAvailablePort = async (preferredPort: number, maxAttempts: number = 10): Promise<number> => {
//   for (let i = 0; i < maxAttempts; i++) {
//     const portToCheck = preferredPort + i
//     const available = await isPortAvailable(portToCheck)

//     if (available) {
//       return portToCheck
//     }
//   }

//   throw new Error(`No available port found starting from ${preferredPort} after ${maxAttempts} attempts`)
// }

// /**
//  * Get port from environment or find available alternative
//  */
// export const getAvailablePort = async (): Promise<number> => {
//   const preferredPort = parseInt(process.env.PORT || '5000', 10)

//   try {
//     const availablePort = await findAvailablePort(preferredPort)

//     if (availablePort !== preferredPort) {
//       console.log(`⚠️  Port ${preferredPort} is not available, using port ${availablePort} instead`)
//     }

//     return availablePort
//   } catch (error) {
//     console.error('❌ Failed to find available port:', error)
//     throw error
//   }
// }

// /**
//  * Kill process running on specific port (for development)
//  */
// export const killPortProcess = (port: number): Promise<void> => {
//   return new Promise((resolve, reject) => {
//     // For different operating systems
//     const isWindows = process.platform === 'win32'
//     const command = isWindows
//       ? `netstat -ano | findstr :${port} && for /f "tokens=5" %a in ('netstat -ano ^| findstr :${port}') do taskkill /F /PID %a`
//       : `lsof -ti:${port} | xargs kill -9`

//     exec(command, (error: any, stdout: any, stderr: any) => {
//       if (error) {
//         console.log(`No process found on port ${port} or failed to kill`)
//         resolve()
//       } else {
//         console.log(`✅ Killed process on port ${port}`)
//         resolve()
//       }
//     })
//   })
// }
