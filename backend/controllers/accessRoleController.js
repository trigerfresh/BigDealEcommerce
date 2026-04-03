import roleModule from "../modules/roleModule.js";
import roleAccess from "../modules/roleAccess.js";
import Counter from "../modules/counter.js";
import userAccess from "../modules/userAccess.js";
import user from "../modules/user.js";
import ModuleSchema from "../modules/accessModule.js";
import SubModuleSchema from "../modules/subAccessModule.js";
const accessRoleModules = async (req, res) => {
  try {
    const {
      ecommerce,
      inventory,
      masters,
      order_summary,
      setting,
      user,
      role,
    } = req.body;
    const selectedRole = role === "admin" ? 1 : 2;
    const mastersArr = masters.pages;
    const mastersActive = masters.active;
    const ecommerceArr = ecommerce.pages;
    const ecommerceActive = ecommerce.active;
    const settingArr = setting.pages;
    const settingActive = setting.active;
    const userArr = user.pages;
    const userActive = user.active;
    const findAccessRole = await accessRole.findOne({ id: selectedRole });
    findAccessRole.masters.active = mastersActive;
    findAccessRole.ecommerce.active = ecommerceActive;
    findAccessRole.setting.active = settingActive;
    findAccessRole.user.active = userActive;
    findAccessRole.masters.accessPages = generateAccessPages(mastersArr, true);
    findAccessRole.ecommerce.accessPages = generateAccessPages(
      ecommerceArr,
      true,
    );
    findAccessRole.setting.accessPages = generateAccessPages(settingArr, true);
    findAccessRole.user.accessPages = generateAccessPages(userArr, true);
    await accessRole.findByIdAndUpdate(findAccessRole._id, {
      $set: {
        masters: findAccessRole.masters,
        ecommerce: findAccessRole.ecommerce,
        setting: findAccessRole.setting,
        user: findAccessRole.user,
      },
    });
    res
      .status(201)
      .json({ success: true, message: `${selectedRole} is Updated` });
  } catch (err) {
    console.log(err);
  }
};
const accessRoleDetails = async (req, res) => {
  try {
    const { role, data } = req.body;
    const selectedRole = role === "admin" ? 1 : 2;

    const structuredModules = mapFlatPermissions(data);
    if (!structuredModules) {
      return res
        .status(404)
        .json({ success: false, message: "Data Not Found" });
    }
    const update = {};

    if (structuredModules.masters)
      update["masters"] = structuredModules.masters;
    if (structuredModules.e_commerce)
      update["ecommerce"] = structuredModules.e_commerce;
    if (structuredModules.setting)
      update["setting"] = structuredModules.setting;
    if (structuredModules.user) update["user"] = structuredModules.user;
    if (structuredModules.inventory)
      update["inventory"] = structuredModules.inventory;
    if (structuredModules.order_summary)
      update["order_summary"] = structuredModules.order_summary;
    const AccessRoleSchema = await accessRole.findOneAndUpdate(
      { id: selectedRole }, // or _id
      { $set: update },
      { new: true },
    );
    if (!AccessRoleSchema) {
      return res
        .status(404)
        .json({ success: false, message: "Data Not Found" });
    }
    res.status(201).json({ success: true, message: "Updated SuccessFully" });
  } catch (err) {
    console.log(err);
  }
};

const setAdminAndExecutiveRoleAccess = async (req, res) => {
  try {
    const { roleAccess, selected } = req.body;

    // console.log(roleAccess, selected);
    let modules = [];
    let submodules = [];

    let moduleKey = 0;
    let submodulesKey = 0;

    roleAccess.forEach((access) => {
      const { id, accessPages } = access;
      modules[moduleKey] = id;
      moduleKey++;
      accessPages.forEach((page) => {
        submodules[submodulesKey] = page;
        submodulesKey++;
      });
    });
    if (selected === "admin") {
      await roleModule.findOneAndUpdate(
        { role: "Admin", id: 1 },
        {
          $set: {
            modules,
            submodules,
          },
        },
      );
    } else {
      console.log("Executive");
      await roleModule.findOneAndUpdate(
        { role: "Executive", id: 3 },
        {
          $set: {
            modules,
            submodules,
          },
        },
      );
    }
    // use parsedRoleAccess safely
    res.json({ message: "Role access saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const setRoleAccess = async (req, res) => {
  try {
    const { roles, selected } = req.body;
    if (selected === "admin") {
      roles.forEach(async (role) => {
        const { moduleId, submoduleId, permissions } = role;
        const [objAdd, objEdit, objDelete, objPrint, objExport] = permissions;
        let updateRoleAccess = {
          add_access: objAdd.is_checked,
          edit_access: objEdit.is_checked,
          delete_access: objDelete.is_checked,
          export_access: objExport.is_checked,
          print_access: objPrint.is_checked,
        };
        await roleAccess.findOneAndUpdate(
          {
            role: "Admin",
            module_id: moduleId,
            submodule_id: submoduleId,
          },
          { $set: updateRoleAccess },
        );
      });
      res
        .status(201)
        .json({ success: true, message: "Admin Role Access Change" });
    } else {
      roles.forEach(async (role) => {
        const { moduleId, submoduleId, permissions } = role;
        const [objAdd, objEdit, objDelete, objPrint, objExport] = permissions;
        let updateRoleAccess = {
          add_access: objAdd.is_checked,
          edit_access: objEdit.is_checked,
          delete_access: objDelete.is_checked,
          export_access: objExport.is_checked,
          print_access: objPrint.is_checked,
        };
        await roleAccess.findOneAndUpdate(
          {
            role: "Executive",
            module_id: moduleId,
            submodule_id: submoduleId,
          },
          { $set: updateRoleAccess },
        );
      });
      res
        .status(201)
        .json({ success: true, message: "Executive Role Access Change" });
    }
  } catch (err) {
    console.log(err);
  }
};

const getRoleAccessData = async (req, res) => {
  try {
    const getRoleModule = await roleModule.find();
    if (!getRoleModule) {
      return res
        .status(404)
        .json({ success: false, message: "Role Module Not Found" });
    }
    const getRoleAccess = await roleAccess.find();
    if (!getRoleAccess) {
      return res
        .status(404)
        .json({ success: false, message: "Role Access Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Data Found Successfully",
      getRoleModule,
      getRoleAccess,
    });
  } catch (err) {
    console.log(err);
  }
};

// get details Access Data
const getDetailAccessAccordingToUser = async (req, res) => {
  try {
    const { adminId } = req.user;

    const findUser = await user.findById(adminId).lean();
    if (!findUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const roleName = findUser.role === "admin" ? "Admin" : "Executive";

    const [userAccessData, roleAccessData, allModules, allSubModules] =
      await Promise.all([
        userAccess.find({ user_id: findUser.id }).lean(),
        roleAccess.find({ role: roleName }).lean(),
        ModuleSchema.find({ active: "0" }).lean(),
        SubModuleSchema.find({ active: "1" }).lean(),
      ]);

    // 🔁 Convert arrays to maps for fast lookup
    const moduleMap = new Map(allModules.map((m) => [m.module_id, m]));
    const subModuleMap = new Map(allSubModules.map((s) => [s.id, s]));

    const roleAccessMap = new Map(
      roleAccessData.map((r) => [`${r.module_id}_${r.submodule_id}`, r]),
    );

    const filterAccessRole = userAccessData.map((uAccess) => {
      const key = `${uAccess.module_id}_${uAccess.submodule_id}`;
      const roleAccess = roleAccessMap.get(key) || {};

      return {
        moduleId: uAccess.module_id,
        module: moduleMap.get(uAccess.module_id) || null,
        submoduleId: uAccess.submodule_id,
        subModule: subModuleMap.get(uAccess.submodule_id) || null,

        add: haveAccess(roleAccess.add_access, uAccess.add_access),
        edit: haveAccess(roleAccess.edit_access, uAccess.edit_access),
        delete: haveAccess(roleAccess.delete_access, uAccess.delete_access),
        export: haveAccess(roleAccess.export_access, uAccess.export_access),
        print: haveAccess(roleAccess.print_access, uAccess.print_access),
      };
    });

    return res.status(200).json({
      success: true,
      data: filterAccessRole,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

function haveAccess(access1, access2) {
  // console.log(access1, access2);
  return access1 == 1 || access2 == 1 ? 1 : 0;
}
export {
  accessRoleModules,
  accessRoleDetails,
  setAdminAndExecutiveRoleAccess,
  setRoleAccess,
  getRoleAccessData,
  getDetailAccessAccordingToUser,
};

function generateAccessPages(subModules, active = true) {
  return subModules.map((name) => ({
    subModuleName: name,
    active,
    permissions: {
      add: "0",
      edit: "0",
      delete: "0",
      print: "0",
      export: "0",
    },
  }));
}

function mapFlatPermissions(flatList) {
  const result = {};

  for (const item of flatList) {
    const key = item.moduleName.toLowerCase().replace(/[- ]/g, "_");

    if (!result[key]) {
      result[key] = {
        active: true,
        accessPages: [],
      };
    }

    result[key].accessPages.push({
      subModuleName: item.subModuleId.toLowerCase(),
      active: true,
      permissions: {
        add: item.permissions.add === "1",
        edit: item.permissions.edit === "1",
        delete: item.permissions.delete === "1",
        print: item.permissions.print === "1",
        export: item.permissions.export === "1",
      },
    });
  }

  return result;
}
