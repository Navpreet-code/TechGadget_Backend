import { Address } from "../Models/Address_Model.js";

// Add Address
export const AddAddress = async (req, resp) => {
  const { FullName, PhoneNumber, City, State, Country, PinCode, Address: AddressLine } = req.body;
//   const UserId = "68b6c30bba25bbf99f84a9d1";
  const UserId = req.User;
  try {
    let NewAddress = new Address({
      UserId, FullName, PhoneNumber, City, State, Country, PinCode, Address: AddressLine,
    });
    await NewAddress.save();
    resp.json({ success: true, message: "Address Added Successfully", data: NewAddress });
  } 
  catch (error) {
    resp.status(500).json({ success: false, Message: "Error Adding Address", Error: error.message });
  }
};

// Get All Addresses of a User
export const GetAddress = async (req, resp) => {
    // const UserId= "68b6c30bba25bbf99f84a9d1";
    const UserId = req.User;
  try {
    let Addresses = await Address.find({ UserId});
     if (!Addresses) {
      return resp.status(404).json({ Message: "No Addresses Found" });
    }
    resp.status(200).json({Message: "User Addresses", data: Addresses});
  } 
  catch (error) {
    resp.status(500).json({ Message: "Error Fetching Addresses", Error: error.message
    });
  }
};

// Remove Address by ID
export const RemoveAddress = async (req, resp) => {
  try {
    const { id } = req.params; 
    const UserId = req.User; 
    if (!id) {
      return resp.status(400).json({
        success: false,
        Message: "Address ID is required",
      });
    }
    const address = await Address.findOne({ _id: id, UserId });
    if (!address) {
      return resp.status(404).json({
        success: false,
        Message: "Address not found or not authorized to delete",
      });
    }
    // Delete the address
    await Address.findByIdAndDelete(id);
    return resp.status(200).json({
      success: true,
      Message: "Address Removed Successfully",
      addressId: id,
    });
  } catch (error) {
    console.error("Error removing address:", error.message);
    return resp.status(500).json({
      success: false,
      Message: "Error removing address",
      Error: error.message,
    });
  }
};

// Update Address by ID
export const UpdateAddress = async (req, resp) => {
  try {
    const { id } = req.params; 
    const UserId = req.User;   
    const { FullName, PhoneNumber, City, State, Country, PinCode, Address: AddressLine } = req.body;
    if (!id) {
      return resp.status(400).json({
        success: false,
        Message: "Address ID is required",
      });
    }

    const address = await Address.findOne({ _id: id, UserId });
    if (!address) {
      return resp.status(404).json({
        success: false,
        Message: "Address not found or not authorized to update",
      });
    }
    address.FullName = FullName || address.FullName;
    address.PhoneNumber = PhoneNumber || address.PhoneNumber;
    address.City = City || address.City;
    address.State = State || address.State;
    address.Country = Country || address.Country;
    address.PinCode = PinCode || address.PinCode;
    address.Address = AddressLine || address.Address;

    await address.save();
    return resp.status(200).json({
      success: true,
      Message: "Address Updated Successfully",
      data: address,
    });

  } catch (error) {
    console.error("Error updating address:", error.message);
    return resp.status(500).json({
      success: false,
      Message: "Error updating address",
      Error: error.message,
    });
  }
};
