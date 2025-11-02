import React from 'react';
import Select from 'components/ui/Select';
import Icon from 'components/AppIcon';

const RoleSelector = ({ selectedRole, onRoleChange, error }) => {
  const roleOptions = [
    { 
      value: 'admin', 
      label: 'System Administrator',
      description: 'Full system access and management'
    },
    { 
      value: 'organization', 
      label: 'Organization Administrator',
      description: 'Universities, exam boards, government/professional bodies'
    },
    { 
      value: 'teacher', 
      label: 'Teacher/Educator',
      description: 'Evaluate and verify AI assessments'
    },
    { 
      value: 'student', 
      label: 'Student',
      description: 'View scores and feedback'
    }
  ];

  const getRoleIcon = (role) => {
    const iconMap = {
      admin: 'Shield',
      organization: 'Building2',
      teacher: 'Users',
      student: 'GraduationCap'
    };
    return iconMap?.[role] || 'User';
  };

  return (
    <div className="space-y-3">
      <Select
        label="Select Your Role"
        description="Choose your role to access the appropriate dashboard"
        options={roleOptions}
        value={selectedRole}
        onChange={onRoleChange}
        error={error}
        required
        placeholder="Choose your role..."
      />
      {selectedRole && (
        <div className="flex items-center space-x-2 p-3 bg-muted rounded-md">
          <Icon name={getRoleIcon(selectedRole)} size={20} className="text-primary" />
          <div>
            <p className="text-sm font-medium text-foreground">
              {roleOptions?.find(r => r?.value === selectedRole)?.label}
            </p>
            <p className="text-xs text-muted-foreground">
              {roleOptions?.find(r => r?.value === selectedRole)?.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleSelector;