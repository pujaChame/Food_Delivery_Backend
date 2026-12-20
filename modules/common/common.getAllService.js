export const getAllGlobalService=async (Model,query={})=>{
     const { limit, skip, sort, ...filter } = query;
       const data = await Model.find(filter)
    .select("-passwordHash")
    .limit(Number(limit))
    .skip(Number(skip))
    .sort(sort)
    .lean();

  return data;
}