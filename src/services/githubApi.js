export const getCompanyInfo = async (company) => {

  try {

    const response = await fetch(
      `https://api.github.com/users/${company}`
    );

    if(!response.ok){
      throw new Error("Company not found");
    }

    const data = await response.json();

    return data;

  } catch(error){

    console.log(error);
    return null;

  }

};