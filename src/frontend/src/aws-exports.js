const awsconfig = {
  Auth: {
    Cognito: {
      region: "us-east-2",
      userPoolId: "us-east-2_rMa922Zjr",
      userPoolClientId: "2i00ftau9qp8rf27oevq80ptto",
      loginWith: {
        email: true,
        username: true
      }
    }
  }
};

export default awsconfig;