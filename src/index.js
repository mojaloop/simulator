/*****
 License
 --------------
 Copyright © 2020-2025 Mojaloop Foundation
 The Mojaloop files are made available by the Mojaloop Foundation under the Apache License, Version 2.0 (the "License") and you may not use these files except in compliance with the License. You may obtain a copy of the License at

 http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, the Mojaloop files are distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

 Contributors
 --------------
 This is the official list of the Mojaloop project contributors for this file.
 Names of the original copyright holders (individuals or organizations)
 should be listed with a '*' in the first column. People who have
 contributed from an organization can be listed under the organization
 that actually holds the copyright for their contributions (see the
 Mojaloop Foundation for an example). Those individuals should have
 their names indented and be marked with a '-'. Email address can be added
 optionally within square brackets <email>.

 * Mojaloop Foundation
 - Name Surname <name.surname@mojaloop.io>
 - Murthy Kakarlamudi murthy@modusbox.com
 --------------
 ******/

'use strict'

const { Util } = require('@mojaloop/central-services-shared')
const Routes = require('./routes')
const Setup = require('.' +
    '/shared/setup')

// How long server.stop() lets in-flight requests finish before it closes their connections.
const SERVER_STOP_TIMEOUT_MS = 5000

let httpHostPort = process.env.HTTP_HOST_PORT || 8444

if (httpHostPort && !isNaN(httpHostPort)) {
  httpHostPort = parseInt(httpHostPort)
}

let server

const start = async () => {
  server = await Setup.initialize({
    service: 'api',
    port: httpHostPort,
    modules: [Routes]
  })
}

const stop = async () => {
  const stopping = server
  server = undefined
  if (stopping) await stopping.stop({ timeout: SERVER_STOP_TIMEOUT_MS })
}

// startingProcess owns the process exit: SIGINT/SIGTERM stop the server and exit 0, an
// uncaught exception, unhandled rejection or failed start stop it and exit non-zero.
module.exports = Util.startingProcess(start, stop)
