
import app from './app.js';
import { env } from './config/env.js';
import { sessionStore } from './config/session.js';

 async function startServer(){
  try{
    await sessionStore.onReady();

    app.listen(env.PORT , () => {
      console.log(`Server running at http://localhost:${env.PORT}`);
      console.log(`MySQL session Store is ready`);
    });
  }catch (error){
    console.error(`Session Store Error:` , error);
    process.exit(1);
  }
 }

 startServer();