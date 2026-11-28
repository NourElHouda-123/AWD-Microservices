/*const app = require('./app');

const PORT = process.env.PORT || 8083;

app.listen(PORT, () => {
  console.log(`meeting microservice running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/swagger-ui`);
});*/

const app = require('./app');
const { Eureka } = require('eureka-js-client');

const PORT = Number(process.env.PORT) || 8083;

// Configuration du client Eureka
const client = new Eureka({
  instance: {
    app: 'MEETING',
    instanceId: `meeting:${PORT}`,
    hostName: 'localhost',
    ipAddr: '127.0.0.1',
    statusPageUrl: `http://localhost:${PORT}/api/meetings/hello`,
    homePageUrl: `http://localhost:${PORT}/`,
    port: {
      '$': PORT,
      '@enabled': 'true'
    },
    vipAddress: 'MEETING',
    dataCenterInfo: {
      '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
      name: 'MyOwn'
    }
  },
  eureka: {
    host: 'localhost',
    port: 8761,
    servicePath: '/eureka/apps/',
    registerWithEureka: true,
    fetchRegistry: false
  }
});

// Démarrage du serveur Meeting
const server = app.listen(PORT, () => {
  console.log(`Meeting microservice running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/swagger-ui`);

  // Enregistrement auprès d'Eureka
  client.start(error => {
    if (error) {
      console.error('Erreur Eureka :', error);
    } else {
      console.log('MEETING enregistré dans Eureka !');
    }
  });
});

// Arrêt propre
function shutdown() {
  client.stop(() => {
    server.close(() => process.exit(0));
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

