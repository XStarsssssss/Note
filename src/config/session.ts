import session from 'express-session';
import MySQLStoreFactory from 'express-msql-session';

import { db } from './database.js';
import { env } from './env.js';

const MySQLStore = MySQLStoreFactory(session);

export const sessionStore = new MySQLStore({
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 10000,
    expiration: 24 * 60 * 60 * 1000,
},
db
);

export const sessionMiddleware = session({
    name: 'g12studyhub.sid',
    secret: env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000,
    },
});