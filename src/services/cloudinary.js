export const uploadImageToCloudinary = async (file, projectId, index) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "const-app"); // preset adı
  formData.append("public_id", `projects/${projectId}/${file.name.split('.')[0]}_${index}`);

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dsgaf3drv/image/upload",
    { method: "POST", body: formData }
  );

  const data = await res.json();
  return data.secure_url; // Firestore’a kaydetmek için
};
