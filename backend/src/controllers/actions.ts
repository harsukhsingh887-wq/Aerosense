import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { sendNoticeEmail } from '../utils/mail';

export const assignAction = async (req: Request, res: Response) => {
  try {
    const { industryId, subordinateId, description, deadline } = req.body;

    const action = await prisma.assignedAction.create({
      data: {
        industryId,
        subordinateId,
        description,
        deadline: new Date(deadline),
        status: 'ASSIGNED',
      },
      include: {
        industry: true,
        subordinate: true,
      },
    });

    // Email Automation System
    const htmlContent = `
      <h2>Aerosense Automated Notice</h2>
      <p><strong>Industry:</strong> ${action.industry.name}</p>
      <p><strong>Location:</strong> Lat ${action.industry.latitude}, Lng ${action.industry.longitude}</p>
      <p><strong>Remarks from PCB Head:</strong> ${description}</p>
      <p><strong>Deadline:</strong> ${new Date(deadline).toLocaleString()}</p>
      <br />
      <p>Please log in to the Aerosense Subordinate Portal to upload your compliance report.</p>
    `;

    await sendNoticeEmail(action.subordinate.email, 'ACTION REQUIRED: Pollution Violation Assigned', htmlContent);

    res.status(201).json(action);
  } catch (error) {
    res.status(500).json({ error: 'Failed to assign action' });
  }
};

export const getActions = async (req: Request, res: Response) => {
  try {
    const userRole = req.user?.role;
    const userId = req.user?.userId;

    let actions;
    if (userRole === 'ADMIN') {
      actions = await prisma.assignedAction.findMany({
        include: { industry: true, subordinate: true, complianceReport: true },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      actions = await prisma.assignedAction.findMany({
        where: { subordinateId: userId },
        include: { industry: true, complianceReport: true },
        orderBy: { createdAt: 'desc' },
      });
    }

    res.json(actions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch actions' });
  }
};

export const updateActionStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const action = await prisma.assignedAction.update({
      where: { id },
      data: { status },
    });

    // If verified by admin, we could trigger another notification here.
    res.json(action);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update action' });
  }
};

export const uploadCompliance = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { notes, fileUrl } = req.body;

    const report = await prisma.complianceReport.create({
      data: {
        actionId: id,
        notes,
        fileUrl,
      },
    });

    // Mark action as completed
    await prisma.assignedAction.update({
      where: { id },
      data: { status: 'COMPLETED' },
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload compliance report' });
  }
};
