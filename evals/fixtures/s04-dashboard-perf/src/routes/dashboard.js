export async function getDashboard(req, res, prisma) {
  const projects = await prisma.project.findMany({ where: { orgId: req.user.orgId } });
  const results = [];
  for (const project of projects) {
    const tasks = await prisma.task.findMany({ where: { projectId: project.id } });
    const members = await prisma.member.findMany({ where: { projectId: project.id } });
    results.push({ ...project, tasks, members });
  }
  res.json({ projects: results });
}
