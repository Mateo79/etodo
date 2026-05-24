const errorHandler = (err, req, res, next) => {
  if (err.message === 'No token'){  //Si pas de Token
    return {msg: 'No token, authorization denied'};
  }

  if (err.message === 'Token is not valid' || err.name === 'JsonWebTokenError'){  //Si mauvais type de token
    return {msg: 'Token is not valid'};
  }

  if (err.message === 'Not found' || err.statusCode === 404){ //Si information pas trouvé
    return {msg: 'Not found'};
  }

  if (err.message === 'Bad parameter' || err.statusCode === 400){ // Mauvais "parametre"
    return {msg: 'Bad parameter'};
  }

  else //Erreur par default
    return {msg: 'Internal server error'};
};