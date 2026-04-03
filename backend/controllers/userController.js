import Counter from '../modules/counter.js'
import bcrypt from 'bcryptjs'
import user from '../modules/user.js'
import userAccess from '../modules/userAccess.js'
import ModuleSchema from '../modules/accessModule.js'
import SubModuleSchema from '../modules/subAccessModule.js'
import accessRole from '../modules/accessRole.js'
import roleAccess from '../modules/roleAccess.js'
import roleModule from '../modules/roleModule.js'
import { basePath } from '../utils/basePath.js'

const createUser = async (req, res) => {
  try {
    const {
      fullname,
      email,
      password,
      phone,
      address,
      city,
      pincode,
      role,
      special_rights,
      ref_by_name,
      ref_by_phone,
      monthly_ctc,
      inventory,
      ordersummary,
      userAccess,
    } = req.body

    const { adminId } = req.user

    // console.log(
    //   adminId,
    //   fullname,
    //   email,
    //   password,
    //   phone,
    //   address,
    //   city,
    //   pincode,
    //   special_rights,
    //   inventory,
    //   ordersummary,
    //   ref_by_name,
    //   ref_by_phone,
    //   monthly_ctc,
    //   role,
    //   userAccess,
    // );

    const imageFilePath = req.file ? req.file.path : null
    const cleanPath = imageFilePath?.replace(basePath, '') || null

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    const counter = await Counter.findOneAndUpdate(
      { name: 'user_id' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    )

    const id = counter.seq
    const createUser = {
      id,
      fullname: fullname,
      password: hashedPassword,
      email: email,
      phone: phone,
      address: address,
      city: city,
      pincode: pincode,
      role: role,
      img: cleanPath,
      companyId: 1,
      ref_by_name,
      ref_by_phone,
      monthly_ctc,
      createdBy: adminId,
      specialRights: special_rights,
    }

    let modules = []
    let subModules = []
    const accessArray = userAccess === null ? [] : convertToArray(userAccess)

    if (special_rights != '0') {
      let count = 0
      let key = 0
      accessArray.forEach((access) => {
        const { id, accessPages } = access
        if (accessPages.length != 0) {
          modules[count] = id
          accessPages.forEach((page) => {
            subModules[key] = page
            key++
          })
          count++
        }
      })
      createUser.modules = modules
      createUser.subModules = subModules
    }

    // console.log(createUser);

    const newUser = new user(createUser)
    await newUser.save()

    res.status(200).json({ success: true, message: 'User was Created' })
  } catch (err) {
    console.log(err)
    if (err.code == 11000) {
      return res.json({ success: false, message: 'User AllReady Exist' })
    }
    return res
      .status(500)
      .json({ success: false, message: `Server Error : ${err}` })
  }
}

const getAllUsersData = async (req, res) => {
  try {
    // 1️⃣ Read page & limit from query params
    const page = parseInt(req.query.page) || 1 // default page = 1
    const limit = parseInt(req.query.limit) || 20 // default limit = 20
    const skip = (page - 1) * limit

    const total = await user.countDocuments({ active: '1' })

    const allUsers = await user
      .find({ active: '1' })
      .skip(skip)
      .limit(limit)
      .exec()

    // 4️⃣ Total pages
    const totalPages = Math.ceil(total / limit)
    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data: allUsers,
    })
  } catch (err) {
    console.log(err)
  }
}

const getUserAccess = async (req, res) => {
  try {
    const { adminId } = req.user
    const userDetails = await user.findOne({ _id: adminId })
    const role = userDetails.role
    const specialRights = userDetails.specialRights
    const getRoleId = role === 'admin' ? 1 : 2

    if (specialRights === '0') {
      const accessData = await accessRole.findOne({ id: getRoleId })

      res.status(200).json({
        success: true,
        message: 'Successfull',
        accessData,
      })
    } else {
      const accessRoleData = await accessRole.findOne({ id: getRoleId })

      const accessModules = await ModuleSchema.find({
        userObjId: adminId,
        active: '1',
      })
      const accessSubModules = await SubModuleSchema.find({
        userObjId: adminId,
        active: '1',
      })
      const accessData = { accessModules, accessSubModules, accessRoleData }
      res.status(200).json({
        success: true,
        message: 'Successfull',
        accessData,
      })
    }
  } catch (err) {
    console.log(err)
  }
}

const getUserData = async (req, res) => {
  try {
    const userId = req.query.userId
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: 'User Id Not Defined' })
    }
    const userDetails = await user.findOne({ id: userId })
    if (!userDetails) {
      return res
        .status(400)
        .json({ success: false, message: 'UserDetails Not Found' })
    }

    res
      .status(200)
      .json({ success: true, message: 'Data Fetch Successfully', userDetails })
  } catch (err) {
    console.log(err)
  }
}

const updateUser = async (req, res) => {
  try {
    const {
      fullname,
      email,
      password,
      phone,
      address,
      city,
      pincode,
      role,
      special_rights,
      ref_by_name,
      ref_by_phone,
      monthly_ctc,
      inventory,
      ordersummary,
      userAccess,
      userId,
    } = req.body

    // console.log(
    //   userId,
    //   fullname,
    //   email,
    //   password,
    //   phone,
    //   address,
    //   city,
    //   pincode,
    //   special_rights,
    //   inventory ?? "0",
    //   ordersummary ?? "0",
    //   ref_by_name,
    //   ref_by_phone,
    //   monthly_ctc,
    //   role,
    // );

    let cleanPath
    if (req.file) {
      const imageFilePath = req.file ? req.file.path : null
      cleanPath = imageFilePath?.replace(basePath, '') || null
    }

    const updateUser = {
      fullname: fullname,
      email: email,
      phone: phone,
      address: address,
      city: city,
      pincode: pincode,
      role: role,
      img: cleanPath,
      ref_by_name,
      ref_by_phone,
      monthly_ctc,
      specialRights: special_rights,
    }

    let modules = []
    let subModules = []
    const accessArray = convertToArray(userAccess)
    console.log(accessArray)

    if (special_rights != '0') {
      let count = 0
      let key = 0
      accessArray.forEach((access) => {
        const { id, accessPages } = access
        if (accessPages.length != 0) {
          modules[count] = id
          accessPages.forEach((page) => {
            subModules[key] = page
            key++
          })
          count++
        }
      })
      updateUser.modules = modules
      updateUser.subModules = subModules
    }

    // console.log("updateUser", updateUser, userId);
    const findUser = await user.findOneAndUpdate(
      { id: userId },
      { $set: updateUser },
      { new: true },
    )
    if (!findUser) {
      return res.status(404).json({ success: false, message: 'User Not Found' })
    }
    return res.status(200).json({ success: true, message: 'User Updated' })
  } catch (err) {
    console.log(err)
  }
}

const searchUser = async (req, res) => {
  // GET /search?query=mobile
  try {
    const { query } = req.query
    let filter = {}
    // 🔍 TEXT SEARCH LOGIC
    if (query) {
      filter.$or = [
        {
          fullname: { $regex: query, $options: 'i' },
        },
      ]
    }
    const getData = await user.find(filter).limit(50)
    res.json(getData)
  } catch (error) {
    console.error('Search API Error:', error)
    res.status(500).json({ error: 'Server error' })
  }
}

import ExcelJS from 'exceljs'

const downloadUsersData = async (req, res) => {
  try {
    // A. Fetch data from MongoDB
    const usersDetails = await user.find({}).lean()

    // B. Create a new Workbook and Worksheet
    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Users Details Data')

    // C. Define Headers and Keys
    worksheet.columns = [
      { header: 'ID', key: 'id', width: 25 },
      {
        header: 'Full Name',
        key: 'fullname',
        width: 35,
      },
      {
        header: 'Email',
        key: 'email',
        width: 25,
      },
      {
        header: 'Phone',
        key: 'phone',
        width: 25,
      },
      {
        header: 'Address',
        key: 'address',
        width: 55,
      },
      {
        header: 'City',
        key: 'city',
        width: 25,
      },
      {
        header: 'pincode',
        key: 'pincode',
        width: 15,
      },
      {
        header: 'Role',
        key: 'role',
        width: 15,
      },
      {
        header: 'createdOn',
        key: 'createdOn',
        width: 20,
        style: { numFmt: 'yyyy-mm-dd' },
      },
    ]

    // D. Add the fetched data rows
    usersDetails.forEach((data) => {
      worksheet.addRow(data)
    })

    // E. Set Response Headers
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    )
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="Users_Data_${Date.now()}.xlsx"`,
    )

    // F. Stream the Workbook to the Response
    await workbook.xlsx.write(res)
    res.end()
  } catch (error) {
    console.error('Error generating XLSX:', error)
    res.status(500).send('Error downloading file: ' + error.message)
  }
}

const deleteUser = async (req, res) => {
  try {
    const userId = req.query.userId
    // console.log(userId);
    if (!userId) {
      return res
        .status(404)
        .json({ success: false, message: 'user Id Not Defined' })
    }
    const deleteUser = await user.findOneAndUpdate(
      { id: userId },
      {
        $set: {
          active: '0',
        },
      },
    )
    if (!deleteUser) {
      return res.status(404).json({ success: false, message: 'User Not Found' })
    }
    res.status(201).json({ success: true, message: 'User Deleted' })
  } catch (err) {
    console.log(err)
  }
}

const getSideBarDetails = async (req, res) => {
  try {
    const modulesAndSubModules = []
    const modules = await ModuleSchema.find({ active: 0 }).sort({
      sort_order: 1,
    })
    const subModules = await SubModuleSchema.find({ active: 1 }).sort({
      sort_order: 1,
    })
    modules.forEach((mod) => {
      let obj = {
        moduleDetails: mod,
        subArray: [],
      }
      subModules.forEach((sub) => {
        if (mod.module_id === sub.module_id) {
          obj.subArray.push(sub)
        }
      })
      modulesAndSubModules.push(obj)
    })
    res
      .status(200)
      .json({ success: true, message: 'All Modules', modulesAndSubModules })
  } catch (err) {
    console.log(err)
  }
}

const setUserAccessRole = async (req, res) => {
  try {
    // console.log(req.body);
    const { roles, userId } = req.body

    if (!roles || !Array.isArray(roles)) {
      return res.status(400).json({ error: 'Invalid data format' })
    }

    roles.forEach(async (role) => {
      const counter = await Counter.findOneAndUpdate(
        { name: 'user_access_id' },
        { $inc: { seq: 1 } },
        { new: true, upsert: true },
      )
      const { moduleId, submoduleId, permissions } = role
      const [objAdd, objEdit, objDelete, objPrint, objExport] = permissions
      let newUserAccess = {
        id: counter.seq,
        user_id: userId,
        submodule_id: submoduleId,
        module_id: moduleId,
        add_access: objAdd.is_checked,
        edit_access: objEdit.is_checked,
        delete_access: objDelete.is_checked,
        export_access: objExport.is_checked,
        print_access: objPrint.is_checked,
      }
      const saveUserAccess = new userAccess(newUserAccess)
      await saveUserAccess.save()
    })

    // console.log(roles, userId);
    res.status(201).json({ success: true, message: 'User Access Role Save' })
  } catch (err) {
    console.log(err)
  }
}

const getUserAccessRole = async (req, res) => {
  try {
    const userId = req.query.userId
    // console.log(userId, "getData");
    if (!userId) {
      return res
        .status(404)
        .json({ success: false, message: 'UserId Not Foound' })
    }
    const findUserAccess = await userAccess.find({ user_id: userId })
    if (!findUserAccess) {
      return res
        .status(404)
        .json({ success: false, message: 'User Access Not Found' })
    }
    res.status(200).json({
      success: true,
      message: 'User Access Found Successfully',
      findUserAccess,
    })
  } catch (err) {
    console.log(err)
  }
}

const updateUserAccessRole = async (req, res) => {
  try {
    const { roles, userId } = req.body

    // console.log("updateAccess", userId);

    if (!roles || !Array.isArray(roles)) {
      return res.status(400).json({ error: 'Invalid data format' })
    }

    roles.forEach(async (role) => {
      const { moduleId, submoduleId, permissions } = role
      const [objAdd, objEdit, objDelete, objPrint, objExport] = permissions
      let newUserAccess = {
        submodule_id: submoduleId,
        module_id: moduleId,
        add_access: objAdd.is_checked,
        edit_access: objEdit.is_checked,
        delete_access: objDelete.is_checked,
        export_access: objExport.is_checked,
        print_access: objPrint.is_checked,
      }
      await userAccess.findOneAndUpdate(
        {
          user_id: userId,
          submodule_id: submoduleId,
          module_id: moduleId,
        },
        {
          $set: newUserAccess,
        },
      )
    })

    // console.log(roles, userId);
    res.status(201).json({ success: true, message: 'User Access Role Save' })
  } catch (err) {
    console.log(err)
  }
}

const userAccessAccordingToConductions = async (req, res) => {
  try {
    // getting id from userAuth MiddleWare
    const { adminId } = req.user
    if (!adminId) {
      return res
        .status(404)
        .json({ success: false, message: 'User is Not Authorize' })
    }
    // find User According Id For ModuleAnd SusubModules Details Of User Special Rights
    const findUser = await user.findOne({ _id: adminId })
    if (!findUser) {
      return res.status(404).json({ success: false, message: 'User Not Found' })
    }
    // Distructure modules and SubModules from user Document
    const { modules, subModules, role } = findUser

    // creating array to store access data
    let accessModules = []
    let accessSubModules = []

    // if User Role is Admin
    if (role === 'admin') {
      // get Admin roleModule data of Admin
      const adminModule = await roleModule.findOne({ role: 'Admin' })

      // destructure module and subModules
      const { modules: adminModules, submodules: adminSubModules } = adminModule

      const missingSubModules = adminSubModules.filter(
        (id) => !subModules.includes(id),
      )
      accessSubModules = [...new Set([...subModules, ...missingSubModules])]

      const missingModules = adminModules.filter((id) => !modules.includes(id))
      accessModules = [...new Set([...modules, ...missingModules])]

      // console.log(
      //   "Admin Filter",
      //   accessModules,
      //   accessModules.length,
      //   accessSubModules,
      //   accessSubModules.length,
      // );
    } else if (role === 'Executive') {
      // get exexctive roleModule data of Admin
      const executiveModule = await roleModule.findOne({ role: 'Executive' })
      // destructure module and subModules
      const { modules: executiveModules, submodules: executiveSubModules } =
        executiveModule
      const missingSubModules = executiveSubModules.filter(
        (id) => !subModules.includes(id),
      )
      accessSubModules = [...subModules, ...missingSubModules]

      const missingModules = executiveModules.filter(
        (id) => !modules.includes(id),
      )
      accessModules = [...modules, ...missingModules]
      // console.log(
      //   "Executive Filter",
      //   accessModules,
      //   accessModules.length,
      //   accessSubModules,
      //   accessSubModules.length,
      // );
    }

    const allModules = await ModuleSchema.find({ active: 0 })
    const allSubModule = await SubModuleSchema.find({ active: 1 })

    // Get a clean list of module objects
    const filterModules = accessModules
      .map((modId) => {
        return allModules.find((allMod) => allMod.module_id === modId)
      })
      .filter(Boolean) // Removes any 'undefined' if an ID wasn't found

    // Get a clean list of submodule objects
    const filterSubModule = accessSubModules
      .map((subId) => {
        return allSubModule.find((allSub) => allSub.id === subId)
      })
      .filter(Boolean) // This handles your "undefined" check automatically

    let modulesAndSubModules = []
    filterModules.map((mod, key) => {
      modulesAndSubModules[key] = {
        moduleDetails: mod,
        subArray: filterSubModule.filter(
          (sub) => mod.module_id === sub.module_id,
        ),
      }
    })

    // console.log("filterModules:", modulesAndSubModules);

    return res.status(200).json({ success: true, modulesAndSubModules })
  } catch (err) {
    console.log(err)
  }
}

export {
  createUser,
  getAllUsersData,
  getUserAccess,
  getUserData,
  updateUser,
  searchUser,
  downloadUsersData,
  deleteUser,
  setUserAccessRole,
  getSideBarDetails,
  getUserAccessRole,
  updateUserAccessRole,
  userAccessAccordingToConductions,
}

// async function checkIfAnyExtraSubModules(
//   moduleArr,
//   ModuleName,
//   findModules,
//   userId,
//   subModuleId,
// ) {
//   const ModuleFor = findModules.find((m) => m.moduleName === ModuleName);
//   const moduleId = ModuleFor.moduleId;
//   const beforeSubModules = await SubModuleSchema.find({ moduleId });
//   const beforeSubDataValues = beforeSubModules.map((m) => m.dataValue);
//   const cleanedModuleArr = moduleArr.filter(
//     (item) => !beforeSubDataValues.includes(item),
//   );
//   console.log(cleanedModuleArr);
//   if (cleanedModuleArr) {
//     createSubModules(cleanedModuleArr, userId, moduleId, subModuleId);
//   }
// }

// async function updateUserModuleData(
//   ModuleName,
//   userId,
//   findModules,
//   moduleArray,
// ) {
//   // ---- SUB MODULES (Masters) ----
//   const ModuleFor = findModules.find((m) => m.moduleName === ModuleName);
//   if (ModuleFor) {
//     const moduleId = ModuleFor.moduleId;

//     // deactivate all first
//     await SubModuleSchema.updateMany(
//       { moduleId, userObjId: userId },
//       { $set: { active: "0" } },
//     );

//     // activate selected
//     for (const value of moduleArray) {
//       await SubModuleSchema.updateOne(
//         { moduleId, userObjId: userId, dataValue: value },
//         { $set: { active: "1" } },
//       );
//     }
//   }
// }

function convertToArray(stringArray) {
  if (!stringArray) return []
  const raw = stringArray // JSON string
  const array = JSON.parse(raw)
  return array
}

// function createSubModules(subModulesArray, userId, moduleId, subModuleId) {
//   try {
//     if (subModulesArray.length <= 0) return;
//     let subArray = [];
//     subModulesArray.forEach((subModule, key) => {
//       let sub = subModuleObj(
//         userId,
//         moduleId,
//         subModuleId + key,
//         subModule,
//         key + 1,
//       );
//       subArray[key] = sub;
//     });
//   } catch (err) {
//     console.log(err);
//   }
// }

// async function subModuleObj(
//   userId,
//   moduleId,
//   subModuleId,
//   dataValue,
//   sortOrder,
// ) {
//   const sub = {
//     userObjId: userId,
//     active: "1",
//     moduleId,
//     subModuleId,
//     subModuleName: formatLabel(dataValue),
//     dataValue,
//     sortOrder,
//   };
//   const newSubModule = new SubModuleSchema(sub);
//   newSubModule.save();
//   return sub;
// }

function formatLabel(key, options = { singular: false }) {
  if (!key || typeof key !== 'string') return ''

  let label = key
    .replace(/[_-]+/g, ' ') // static_pages → static pages
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase()) // Capitalize each word

  if (options.singular) {
    label = label.replace(/\b(\w+)s\b/gi, '$1') // banners → banner
  }

  return label
}

// const masterObj = {
//   active: mastersAccess,
//   accessPages: masters[1],
// };
// const ecommerceObj = {
//   active: ecommerceAccess,
//   accessPages: ecommerce[1],
// };
// const settingObj = {
//   active: settingAccess,
//   accessPages: setting[1],
// };
// const userObj = {
//   active: userAccess,
//   accessPages: users[1],
// };

// const createAccessControl = {
//   id: accessId,
//   userObjId: newUser._id,
//   active: "1",
//   inventory: inventoryAccess,
//   order_summary: orderSummaryAccess,
//   masters: masterObj,
//   ecommerce: ecommerceObj,
//   setting: settingObj,
//   user: userObj,
// };

// const newAcces = new userAccessModule(createAccessControl, { new: true });
