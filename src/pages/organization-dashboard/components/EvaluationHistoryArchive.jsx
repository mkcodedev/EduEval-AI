import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';
import Icon from 'components/AppIcon';
 

const EvaluationHistoryArchive = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  
  const [dateRange, setDateRange] = useState('');

  const subjectOptions = [
  { value: '', label: 'All Subjects' },
  { value: 'mathematics', label: 'Mathematics' },
  { value: 'physics', label: 'Physics' },
  { value: 'chemistry', label: 'Chemistry' },
  { value: 'biology', label: 'Biology' },
  { value: 'english', label: 'English Literature' },
  { value: 'history', label: 'History' }];


  const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'completed', label: 'Completed' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' }];


  


  const dateRangeOptions = [
  { value: '', label: 'All Time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'quarter', label: 'This Quarter' },
  { value: 'year', label: 'This Year' }];


  // Remove demo evaluation history; start with empty dataset
  const evaluationHistory = [];


  // Reserved for future: status badges for table rows

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSubject('');
    setSelectedStatus('');
    setDateRange('');
  };

  const exportData = () => {
    console.log('Exporting evaluation history data...');
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Evaluation History</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Search and filter through your evaluation archive
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={exportData} iconName="Download" iconPosition="left">
              Export Data
            </Button>
            <Button variant="outline" onClick={clearFilters} iconName="RotateCcw" iconPosition="left">
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Input
            type="search"
            placeholder="Search evaluations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="lg:col-span-2" />

          
          <Select
            placeholder="Subject"
            options={subjectOptions}
            value={selectedSubject}
            onChange={setSelectedSubject} />

          
          <Select
            placeholder="Status"
            options={statusOptions}
            value={selectedStatus}
            onChange={setSelectedStatus} />

          
          <Select
            placeholder="Date Range"
            options={dateRangeOptions}
            value={dateRange}
            onChange={setDateRange} />

        </div>
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block">
        {evaluationHistory.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No evaluation history yet.</div>
        ) : (
          <div className="overflow-x-auto">{/* Placeholder for future data table */}</div>
        )}
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden p-4">
        {evaluationHistory.length === 0 && (
          <div className="p-6 text-center text-muted-foreground bg-muted/30 rounded-lg">No evaluation history yet.</div>
        )}
      </div>
      {/* Pagination */}
      <div className="p-4 border-t border-border">
        <p className="text-sm text-muted-foreground text-center">No evaluations found</p>
      </div>
    </div>);

};

export default EvaluationHistoryArchive;