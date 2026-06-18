import { createJob } from '../../utils/job.js'
import { sleep } from '../../utils/sleep.js'

export default createJob({
  name: 'SlowHttpJob',

  handle: async () => {
    await sleep(5)

    console.log('Processamento lento executado pelo worker.')
  }
})